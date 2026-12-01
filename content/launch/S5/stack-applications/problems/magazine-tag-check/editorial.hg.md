## Samasya

**Page `<poem>` aur `</poem>` jaise tags ki list hai. Har closing tag ko usi naam ka sabse naya khula hissa band karna hai, aur kuch khula nahi rehna chahiye. Sabse gehri nesting `d` ke saath `OK d` print karo, ya pehli galti ki position ke saath `BAD i` (`m + 1` agar hisse khule reh gaye).**

```text
Input                                      Output
2                                          OK 2
6                                          BAD 3
<sec> <poem> </poem> <ad> </ad> </sec>
4
<a> <b> </a> </b>
```

Pehle page me poem aur ad section ke andar baithe hain: ek saath zyada se zyada 2 hisse khule hain. Doosre page me tag 3 `</a>` hai, par sabse naya khula hissa `<b>` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi "matching" samasya me fail hone ke teen tareekon ke baare me poochho: "kuch khula na ho aur closer aaye?", "galat kind ka closer?", "end me bache openers?". Yahan har ek ka apna jawab hai, to tumhe unhe alag pehchaanna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ye bracket matching hai, par "kinds" **naam** hain, aur wo kitne bhi ho sakte hain.
- Closing tag ko **sabse naye** khule hisse se milna chahiye, us naam ke kisi bhi khule hisse se nahi.
- Agar kuch fail ho, to hum us pehle closing tag ki **position** batate hain jo fit nahi hota, 1 se ginti.
- Agar kuch fail nahi hota par hisse abhi khule hain, to jawab `BAD m+1` hai: galti "aakhri tag ke baad" hai.
- Agar page sahi hai, to hum **depth** bhi batate hain: ek saath khule hisson ki sabse badi ginti.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string checkTags(const vector<string>& tokens) {
    // stack of open names, and the deepest size seen
    // return "OK d" or "BAD i"
}
```

### Input ke baare me sawaal

- Kya ek hi naam do baar khula ho sakta hai, ek ke andar doosra? **Haan**, jaise `<i> <i> </i> </i>`.
- Kya page closing tag se shuru ho sakta hai? **Haan.** Tab jawab `BAD 1` hai.
- Kya naamon ki shuruaat same ho sakti hai, jaise `a` aur `ab`? **Haan.** **Poora** naam milao.
- Nesting kitni gehri ja sakti hai? `2.5 · 10^4` tak.

### Output ke baare me sawaal

- Kya galat page ke liye depth print hoti hai? **Nahi.** Sirf `BAD i`.
- Agar kai galtiyan hain, to kaunsi ginti me aati hai? **Pehla** closing tag jo fit nahi hota. Hum wahin rukte hain.
- Kya `BAD m+1` kisi pehle ki galti ke saath ho sakta hai? **Nahi.** Pehle ki galti pehle report hoti hai.

### Ek tag kaise padhein?

Har tag ek token hai jisme andar koi space nahi, to spaces se tokens padhne par ek baar me ek tag milta hai. Uska pehla character hamesha `<` aur aakhri hamesha `>` hai. Agar doosra character `/` hai, to ye closing tag hai, aur naam teesre character se `>` ke pehle wale tak hai. Warna ye opening tag hai, aur naam doosre character se `>` ke pehle wale tak hai. `</poem>` ka naam `poem` hai; `<poem>` ka bhi `poem`. Har language me ye kaatna sahi karna kaam ka chhota par asli hissa hai: yahan ek off-by-one `poem` ko `oem` ya `poem>` bana deta hai, aur tab koi closing tag kabhi match nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
<a> <b> </b>        ->  BAD 4
```

**Kyun ye example?** Har closing tag fit hota hai, par `<a>` kabhi band nahi hota. Galti aakhri tag ke baad hi milti hai, to position `m + 1 = 4` hai.

```text
<poem> <ad> </poem> </ad>   ->  BAD 3
```

**Kyun ye example?** Har naam ek baar khulta aur ek baar band hota hai. Agar tum sirf har naam ki ginti karo, sab theek lagta hai. **Order** galat hai: `</poem>` tab aata hai jab `<ad>` sabse naya khula hissa hai.

```text
<a> </a> <a> </a>   ->  OK 1
```

**Kyun ye example?** Ek hi naam do baar khulta hai, par kabhi apne andar nahi. Depth **ek saath** khule hisson ki sabse badi ginti hai, jo 1 hai, opening tags ki ginti nahi.

Haath se chalane ke liye hum pehla sample lenge: nesting wala ek sahi page, aur crossing tags wala ek page.

Kuch observations:

- Sirf sabse naya khula hissa abhi band ho sakta hai. Ye **LIFO** hai, to hum **naamon ka stack** rakhte hain.
- Kisi bhi pal khule hisson ki ginti **stack ka size** hai. To depth bas ab tak dekha sabse bada stack size hai.
- Pehli galti hamesha **closing** tag par hoti hai, ya end me. Opening tag apne aap me kabhi galti nahi ho sakta.

### Brute force

Ek dheema par natural idea: sahi page me kahin na kahin hamesha aisa opening tag hota hai jiske theek baad uska apna closing tag ho, jaise `<ad> </ad>`. Aise pairs baar-baar hatao. Agar sab gayab ho jaaye, page sahi hai. **Pehli** galti dhoondhne ke liye ye lambe hote prefixes par karo, aur us pehle prefix par ruko jisme aisa closing tag bache jo kabhi hat na sake.

```text
<sec> <poem> </poem> <ad> </ad> </sec>
<sec> <ad> </ad> </sec>
<sec> </sec>
(empty)
```

Ye sahi hai, aur chhote tests par tez jawab ko isi se jaanchte hain. Ye kuch sikhaata bhi hai: hataya gaya pair hamesha apne closing tag ke bagal wala opening tag hai, matlab andar ka hissa **pehle** band hua. Brute force LIFO order dheeme tareeke se dhoondhta hai, page ko andar se bahar chheel kar. Stack wahi pairs usi order me milta hai, par baayen se padhte hue, bina dobara scan kiye. Par har hataana list scan karke nayi banata hai, aur hum ise har prefix ke liye dohraate hain: worst case me lagbhag `O(m^3)`. `5 · 10^4` tags ke saath ye bekaar hai.

### Optimal

Tags ko ek baar baayen se daayen padho, naamon ke stack aur ek variable `depth` ke saath:

- **opening tag** `<x>`: `x` push karo; `depth = max(depth, size of stack)` karo.
- position `k` par **closing tag** `</x>`: agar stack khaali hai, ya uska top `x` nahi, to jawab `BAD k` hai. Warna pop karo.
- **aakhri tag ke baad**: agar stack khaali nahi, jawab `BAD m+1` hai. Warna `OK depth`.

```python
def check_tags(tokens):
    st = []
    depth = 0
    for k, tok in enumerate(tokens):
        if tok[1] != "/":
            st.append(tok[1:-1])
            depth = max(depth, len(st))
        else:
            name = tok[2:-1]
            if not st or st[-1] != name:
                return f"BAD {k + 1}"
            st.pop()
    if st:
        return f"BAD {len(tokens) + 1}"
    return f"OK {depth}"
```

Tag padhne ke liye uska doosra character dekho: `/` matlab closing tag. Naam `<` (ya `</`) aur `>` ke beech ka hissa hai. Hum sirf **naam** push karte hain, poora tag nahi, taaki top ko closing tag ke naam se seedha milaya ja sake.

Chalo pehla sample position 1 se haath se chalate hain. Stack neeche se upar banaya hai.

```text
k  tag       action                    stack          depth
1  <sec>     push sec                  sec            1
2  <poem>    push poem                 sec poem       2
3  </poem>   top is poem: pop          sec            2
4  <ad>      push ad                   sec ad         2
5  </ad>     top is ad: pop            sec            2
6  </sec>    top is sec: pop           (empty)        2
end          stack empty               OK 2
```

```text
k  tag       action                    stack          depth
1  <a>       push a                    a              1
2  <b>       push b                    a b            2
3  </a>      top is b, not a           BAD 3
```

Aur doosre sample ka pehla page, jahan galti end me hai:

```text
1 <quiz>  2 <q>  3 </q>  4 <q>  5 <b>  6 </b>  7 </q>
after tag 7 the stack is: quiz
not empty -> BAD 8
```

#### Teen aur pages, trace kiye hue

```text
<i> <i> <i> </i> </i> </i>
stack sizes after each tag: 1 2 3 2 1 0      -> OK 3

</note>
tag 1 closes note, nothing is open           -> BAD 1

<ab> <a> </a> </ab> <a> </ab>
after tag 4 the stack is empty; tag 5 pushes a;
tag 6 closes ab, but a is on top             -> BAD 6
```

Pehla page ek naam teen baar use karta hai, nested, aur depth teeno ko ginti hai. Closing `</i>` hamesha sabse andar wala `<i>` band karta hai, kyunki wahi top par hai; stack ko kabhi jaanna nahi padta ki kaunsa `<i>` kaunsa hai. Doosra page bilkul pehle tag par fail hota hai. Teesra page chaar tags tak sahi hai, phir tag 6 par fail hota hai. Ye ye bhi dikhata hai ki poore naam kyun milane chahiye: `a` aur `ab` ek hi letter se shuru hote hain.

#### Depth sabse bada stack size kyun hai

Kisi bhi pal khule hisse theek stack ke naam hain: hissa khulne par push hota hai aur band hone par pop. To "abhi kitne hisse khule hain" stack ka size hai, aur sabse gehri nesting poore page par sabse bada size hai. Ise sirf push ke theek baad check karna hai, kyunki pop stack ko kabhi bada nahi karta.

#### Pehla fail hone wala closing tag hi sahi jawab kyun hai

Position `k` se pehle har closing tag sabse naye khule hisse se mila, to `k - 1` tak ka page abhi bhi sahi page me poora kiya ja sakta tha. Position `k` par closing tag fit nahi ho sakta: ya to kuch khula nahi, ya sabse naye khule hisse ka naam alag hai, aur wo hissa kisi bhi purane se pehle band hona chahiye. Koi baad ka tag `k` par hua badal nahi sakta. To `k` theek wo pehli jagah hai jahan page galat hota hai, aur aage padhne se jawab nahi badlega.

> **Note:** Ye kai kind ke brackets wala hi check hai, `(`, `[` aur `{` ki jagah naamon ke saath. Stack ko fark nahi padta ki kitne kinds hain: wo top ko closer se milata hai, chahe wo kaise bhi dikhein.

### Galat mod jo dekhne layak hain

**Final check bhoolna.** Loop har closing tag ko sahi sambhalta hai, aur phir program stack dekhe bina `OK` print kar deta hai. `<a> <b> </b>` `OK 2` ban jaata hai. **Seekh: "padhte waqt kuch galat nahi hua" aur "sab band ho gaya" ek baat nahi hai.**

**Har naam ki ginti.** "Har naam ka counter rakho; closing tag ko apna counter 0 se upar chahiye." `<poem> <ad> </poem> </ad>` ke saath `</poem>` aane par counters kehte hain dono naam khule hain, to ye pass ho jaata hai. **Seekh: ginti yaad rakhti hai ki kitne hisse khule hain, ye nahi ki sabse naya kaunsa hai. Sirf stack order rakhta hai.**

**Galti ke paar padhna.** "Galti report karo, par aage padhte raho aur dekho cheezein khud theek hoti hain ya nahi." Baad ke tags stack ko phir khaali kar sakte hain, aur aage padhne wala program tab galat position ya `OK` bhi print kar sakta hai. **Seekh: pehli galti jawab tay karti hai. Wahin ruko, jaisa statement kehta hai.**

**Java strings par `!=` ya `==`.** `st.peek() != name` do `String` **objects** ko milata hai. `substring` se bana naam har baar naya object hai, to do barabar naam bhi "alag" hain, aur har closing tag galat dikhta hai. **Seekh: Java me text ko `equals` se milao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poora** naam milate hain, sirf pehla letter nahi? Haan.
- Kya hum top dekhne se pehle **khaali** stack check karte hain? Haan.
- Kya hum 0-based index `k` ke liye `k + 1` report karte hain, taaki position 1 se gine? Haan.
- Kya hum loop ke **baad** stack check karte hain, aur khaali na ho to `BAD m+1` print karte hain? Haan.
- Kya depth har **push** ke theek baad update hoti hai? Haan.

Padhna har language me same hai: pehle `t`, phir har page ke liye `m` aur `m` tokens. Kyunki tag me kabhi space nahi hota, saadha token reader chalta hai; hume kabhi poori lines padhni nahi padti.

C me naam zyada se zyada 8 letters ke hain, to har tag 16-byte buffer me aata hai, aur `strcmp` naam milata hai. C++ me `std::string` par `==` text milata hai, jo sahi hai. Java me hum `equals` use karte hain. Python aur JavaScript me strings par `==` aur `===` text milate hain.

> **Note:** Function ke andar jawab string ki tarah banana `main` ko saadha rakhta hai. Loop ke andar se `BAD k` ke saath jaldi lautna "pehli galti par ruko" ka sabse saaf tareeka hai: uske baad kuch bhi galti se chal nahi sakta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam page ke galat hone ke teen tareekon ke baare me sochne me tha, aur is baare me ki har ek kaunsi position report karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: naam stack par jaate hain, har closing tag top jaanchta hai, aur crossing tags position 3 par fail hote hain.

[[visual:magazine-tags-dry-run]]

### Time complexity kya hai?

Har tag ek baar padha jaata hai aur zyada se zyada ek push ya ek pop karta hai. Do naam milane me `L ≤ 8` steps tak lagte hain. To ek page `O(m · L)` leta hai, aur kul Time complexity `O(M · L)` hai, jahan `M ≤ 5 · 10^4` tags ki kul ginti hai.

### Space complexity kya hai?

Stack har opening tag rakh sakta hai, to naamon ke liye `O(m · L)`.

### Dilchasp observations

- Sahi page ki depth stack ki sabse oonchi oonchai bhi hai. `<a> <b> <c> … </c> </b> </a>` jaise page ki depth `m / 2` hai.
- Sahi page ke liye `m` hamesha even hai, aur pehle aur aakhri tag ka naam same hai.
- Agar do pages sahi hain, to ek ke baad doosra rakhne se sahi page banta hai, aur uski depth dono depths me badi wali hai. Ek ko pair `<x> … </x>` ke **andar** rakhne se uski depth me 1 judta hai.
- `BAD i` jawab ke pal ka stack student ke liye kaam ka sandesh hai: wo bahar se andar tak har wo hissa batata hai jo galti ke waqt khula tha.
- `BAD m+1` akela jawab hai jo kisi asli tag ki taraf ishaara nahi karta. Iska matlab hai "page jaldi khatam ho gaya".
- Yahi code HTML jaisa ya XML jaisa text jaanchta hai, jahan tags ke naam hote hain, isiliye editors theek wahi closing tag underline kar paate hain jo galat hai.

### Kisi bhi output par jaldi sanity check

Teen baatein jawab ko nazar se jaanchne deti hain. `OK` tabhi mumkin hai jab `m` even ho. `i ≤ m` wala `BAD i` kisi **closing** tag ki taraf ishaara kare, kabhi opening ki taraf nahi. Aur `OK d` me `1 ≤ d ≤ m / 2` ho. Agar tumhara output inme se koi todta hai, to dekho tum tags kaise padhte ho aur 0-based ya 1-based position.

### Aam galtiyan

- Final check nahi.
- Stack ki jagah har naam ki ginti.
- Java strings par `==` ya `!=`.
- Naamon ka sirf pehla letter milana.
- 0-based position print karna, jisse har `BAD` jawab ek chhota aata hai.
- Depth ko opening tags ki ginti maanna.
- Depth push ki jagah pop ke baad update karna, jo sabse gehre pal ko ek se chook sakta hai.
- Pages ke beech stack aur depth saaf karna bhoolna: ek page ka khula hissa agle me ris jaata hai.

### Tests har galat idea ko kaise pakadte hain

- `left` tests sahi page ke aakhri closing tags kaat dete hain: gayab final check `OK` kehta hai.
- `cross` tests sahi hisse ke baad ek crossing pair jodte hain: har naam ki ginti ise nahi dekhti.
- Har sample me ek closing tag hai jise match hona chahiye, to Java strings par `!=` turant fail hota hai.

### Hamare tests kaunse edge cases jaanchte hain

Sabse chhota sahi page, akela opening tag, galat naam, bagal-bagal do hisse, khula chhoota hissa, beech me extra closing tag, same shuruaat wale naam (`a` aur `ab`), sahi hisse ke baad galti, crossing tags, closing tag se shuru hone wala page, 8 letters ka sabse lamba naam, `2.5 · 10^4` gehri nesting, aur `5000` chhote pages.

### Interview follow-ups

- "Galti ko ek vaakya ki tarah batao." Teen cases hain: `nothing is open`, `expected </x>` (top), aur `<x> is never closed` (end me top).
- "`<br/>` jaise self-closing tags allow karo." Wo ek saath khulte aur band hote hain: stack par kuch nahi badalte, par chaho to depth me gine ja sakte hain.
- "Anjaan tags ignore karo." Allowed naamon ka ek set rakho aur baaki chhod do.
- "Sirf pehli nahi, har galti batao." Tab tumhe tay karna hoga ki galti ke baad kaise sambhlein, jaise matching naam milne tak pop karna, jo web browsers toote pages ke saath karte hain.
- "Sabse gehre hisse ka naam print karo." Jis pal depth badhti hai us pal stack ka top yaad rakho.
- "Tags me attributes ho sakte hain, jaise `<pic size=2>`." Naam ko pehle space par kaato; stack ka logic nahi badalta.

**Reflection: stack ko fark nahi padta ki "kind" kaisa dikhta hai. Ek bracket shape, chaar shapes, ya kitne bhi naam wale tags: sabse naya khula hissa pehle band hona chahiye, aur stack theek wahi order rakhta hai.**
