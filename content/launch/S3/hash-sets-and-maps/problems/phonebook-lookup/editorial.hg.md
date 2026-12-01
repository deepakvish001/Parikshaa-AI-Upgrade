## Samasya

**Register me `n` entries hain, har ek me naam aur phone number, usi order me jisme likhi gayin. Same naam ki baad wali entry purana number badal deti hai. Phir `q` delivery wale ek naam poochhte hain: us naam ka latest number print karo, ya `NOT FOUND`.**

```
Input:
5 4
ravi 9876543210
meena 9123456780
ravi 8800112233
arjun 7012345678
meena 6000000001
ravi
kiran
meena
arjun

Output:
8800112233
NOT FOUND
6000000001
7012345678
```

Ravi aur Meena dono ne ek ek baar number badla, to unki doosri entries ginti hain. Kiran ne register me kabhi kuch nahi likha.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Register me ek naam ek se zyada baar ho sakta hai. Naam ki **aakhri** entry hi uska abhi ka number hai. Pehle wali entries purane numbers hain.

Statement ko tod kar dekho:

- **Har entry save karo**: naam → number. Agar naam pehle se saved hai, to uska number overwrite karo.
- **Har query ka jawab do**: naam lookup karo.
- **Number print karo, ya `NOT FOUND`** jab naam kabhi save hi nahi hua.

Hal ka dhaancha:

```
entries -> a map from name to latest number -> one lookup per query
```

### Input ke sawaal

- Kitni entries aur queries? **Dono 1 se 2 · 10^4.**
- Naam kya hai? **1 se 10 lowercase letters.** Naam exactly compare hote hain: `ab` aur `abc` alag log hain.
- Number kya hai? **10 digits, 6, 7, 8 ya 9 se shuru.** Hum numbers ko kabhi jodte ya compare nahi karte, to unhe strings rakhte hain.

### Output ke sawaal

- Har query ke liye ek line, queries ke order me. Har line ek number hai ya 2 shabd `NOT FOUND`.

## Hal tak pahuncho

Chalo kuch queries haath se answer karte hain.

**Example 1:** upar wala sample → `8800112233`, `NOT FOUND`, `6000000001`, `7012345678`.

**Kyun ye example?** Isme dono updates hain (Ravi aur Meena) aur ek missing naam (Kiran). Jo program pehla number rakhta hai wo Ravi ke liye 9876543210 print karta hai.

**Example 2:** 1 entry `x 9999999999`, queries `x` aur `y` → `9999999999`, `NOT FOUND`.

**Kyun ye example?** Sabse chhota register, 1 letter ke naamon ke saath. Ek query milti hai, ek nahi.

**Example 3:** entries `anu 6123456789`, `bala 7123456789`; queries `chinnu`, `chinnu`, `anu` → `NOT FOUND`, `NOT FOUND`, `6123456789`.

**Kyun ye example?** Wahi missing naam 2 baar poocha jata hai. Kisi naam ke baare me poochhne se register nahi badalna chahiye. Agar pehli query chupke se Chinnu ko khaali number ke saath save kar de, to doosri query use dhoondh legi.

Observations:

- Har query poochhti hai "is key ke neeche kya stored hai?". Ye map ka kaam hai: hash map key → value pairs rakhta hai aur key ko average O(1) me dhoondhta hai.
- Order me save karna aur overwrite karna latest number muft me deta hai. Timestamps ki zaroorat nahi.
- Lookup ko sirf padhna chahiye. Use kabhi naam add nahi karna chahiye.

### Brute force

Har query ke liye upar se saari `n` entries chalo, aur us naam wali aakhri entry ka number yaad rakho.

```
for each query name:
    answer = NOT FOUND
    for each entry (nm, num) in order:
        if nm == name: answer = num
    print answer
```

Ye sahi hai: aakhri match jeetta hai. Iski keemat O(n · q) string comparisons hai, limits par 4 · 10^8. Ye aaram ke liye bahut dheema hai, aur register badhne par jaldi bigadta hai.

### Optimal

Ek baar hash map banao, phir har query ka jawab 1 lookup se do.

```
book = empty map
for each entry (name, num): book[name] = num
for each query name:
    if name is in book: print book[name]
    else: print NOT FOUND
```

Har save aur har lookup average O(1) hai, to poora program O(n + q) hai. Strings letter by letter hash hoti hain, to 1 operation asal me O(naam ki length) ka hai, yahan zyada se zyada 10 letters. Worst case me bahut saari keys ek slot share karti hain aur ek operation O(n) ban jata hai; aage ka ek chapter dikhata hai ki aise inputs kaise bante hain aur unse kaise bachein.

- **C++:** `unordered_map<string, string> book;`. `book[name] = num;` se save karna sahi hai: `[]` naya naam ho to use banata hai aur phir assignment number overwrite karta hai. Lookup ke liye `auto it = book.find(name);` use karo aur `it` ko `book.end()` se compare karo. `book.count(name)` bhi sirf padhta hai.
- **Java:** `HashMap<String, String> book = new HashMap<>();`. `book.put(name, num)` purani value overwrite karta hai. `book.get(name)` missing naam ke liye `null` lautata hai aur kuch add nahi karta. `getOrDefault(name, "NOT FOUND")` yahi 1 call me karta hai.

Ab lalchaane wala galat mod. Student jaanta hai ki C++ me `[]` map padhta hai, to lookup ban jata hai `string num = book[name];` aur phir `if (book.count(name))`. **Lekin ye galat jawab deta hai!** Missing naam ke liye `book[name]` naam ko khaali string ke saath **insert** kar deta hai. Uske baad `count` 1 lautata hai, to program `NOT FOUND` ki jagah khaali line print karta hai. Example 3 me dono Chinnu queries khaali lines print karti hain.

> **Note:** C++ me `m[key]` sirf padhna nahi hai. Missing key par wo key ko default value (khaali string, ya numbers ke liye 0) ke saath bana deta hai. Poochhne ke liye `find` ya `count` use karo, aur `[]` sirf tab jab banana ya badalna ho.

Doosra galat mod updates ka hai. Java me `putIfAbsent(name, num)` safe lagta hai, aur C++ me `book.insert({name, num})` normal save jaisa dikhta hai. Dono kuch nahi karte jab naam pehle se ho, to **pehla** number reh jata hai. Example 1 me ye Ravi ke liye 9876543210 aur Meena ke liye 9123456780 print karta hai.

> **Note:** Jaano kaunsa call overwrite karta hai. C++ `m[k] = v` aur `insert_or_assign` overwrite karte hain; `insert` aur `emplace` nahi. Java `put` overwrite karta hai; `putIfAbsent` nahi.

## Code likho

Pehle sanity checks:

- Kya baad wali entry purana number overwrite karti hai?
- Kya lookup sirf padhta hai, taaki missing naam missing hi rahe?
- Kya output har query ke liye ek line hai, query ke order me?

[[code-tabs]]

C++ `book[name] = num` se save karta hai aur `find` se lookup. Java `put` aur `get` use karta hai aur `null` check karta hai. Python `get` ke saath `dict` use karta hai. JavaScript `Map` use karta hai. C ki library me hash map nahi hai, to wo ek chhota sa khud banata hai: 2^16 slots, open addressing ke saath, naam se keyed.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho Ravi aur Meena ke numbers kaise badle jaate hain, phir 4 queries: 3 hits aur 1 miss.

[[visual:phonebook-dry-run]]

**Time complexity:** average O(n + q), har naam ke hash ko O(1) gin kar kyunki naamon me zyada se zyada 10 letters hain. Brute force O(n · q) tha.

**Space complexity:** map ke liye O(n).

Dilchasp observations:

- **Overwrite karna hi map ka "latest" rakhne ka tareeka hai.** Entries ko order me process karo aur aakhri write jeetta hai.
- **Padhne se likhna nahi hona chahiye.** `find` aur `[]` ka farak tab tak nahi dikhta jab tak missing key na aaye.
- **Jo numbers label hain wo strings rehte hain.** Phone numbers, roll numbers aur PIN codes kabhi jode nahi jaate, to string number type se zyada safe hai.

Aam galtiyan:

- C++ me `m[name]` se lookup karna, jo missing naam insert kar deta hai.
- `putIfAbsent` ya `insert` use karna, jo pehla number rakhte hain.
- 10 digit ka number `int` me rakhna, jo lagbhag 2.1 · 10^9 par ruk jata hai.

Is chapter ke related problems: `vote-tally-winner` (naam se number ki jagah count ka map) aur `map-api-trace` (kaunse map calls insert, overwrite ya sirf read karte hain).

Interview follow-ups:

- **Agar query ko ye bhi dikhana ho ki number kitni baar badla?** Value me ek pair (number, changes) rakho, aur har overwrite par `changes` me 1 jodo.
- **Agar queries kuch letters se shuru hone wale har naam ko maangein?** Hash map iska jawab nahi de sakta, kyunki uska koi order nahi. Sorted map (C++ me `map`, Java me `TreeMap`) ya trie de sakta hai.

**Revision card:** naam → latest number: `m[name] = num` se save karo (Java `put`), `find` / `count` se lookup (Java `get`, `null` check). Average O(n + q). Lookup par `m[name]` khaali number insert karta hai (WA); `insert` / `putIfAbsent` pehla number rakhte hain (WA).

**`[]` se likho, `find` se padho.**
