## Samasya

**Har postfix line (ek-letter operands aur `+ - * / ^`) ke liye wahi expression prefix me print karo. Ise ek function `toPrefix(s)` se likho.**

```text
Input     Output
3         -ab
ab-       +a*bc
abc*+     ^+abc
ab+c^
```

`ab-` matlab `a - b`, to prefix likhta hai `-ab`. `abc*+` matlab `a + (b * c)`, to prefix pehle `+` likhta hai, phir `a`, phir `b * c` ka prefix, jo `*bc` hai. `ab+c^` matlab `(a + b) ^ c`, to prefix likhta hai `^`, phir `+ab`, phir `c`.

## Samasya samjho

Turant code par mat koodo. Notations ke beech conversion string ki tricks jaisa lagta hai, aur string tricks aise shortcuts ko bulaati hain jo galat hote hain. To pehle samjhte hain ki kya wahi rehna chahiye.

> **Note:** Interview me kisi bhi "form A se form B me badlo" kaam me pehle poochho ki kya bachaana hai. Yahan jawab hai: expression ka bilkul wahi tree. Ye har us shortcut ko khatam kar deta hai jo sirf characters ko idhar-udhar karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har line ek **valid postfix** expression hai. Lines ek doosre se alag hain.
- Har operand **ek lowercase letter** hai. Na numbers hain, na spaces.
- Paancho operators `+ - * / ^` **binary** hain: har ek ke theek do operands hain.
- Postfix me operator apne operands ke **baad** aata hai; prefix me unse **pehle**.
- Har operator dono forms me **apne hi** operands rakhta hai, **left pehle, right baad me**.
- Hume kuch bhi simplify ya reorder **nahi** karna, chahe maths ijaazat de.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string toPrefix(const string& s) {
    // read s from left to right
    // keep the finished operands somewhere
    // return the one prefix string that is left
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string leta hai aur utni hi lambai ki ek string lautata hai: wahi letters aur operators, naye order me.

### Input ke baare me sawaal

- Kya line ek akela letter ho sakti hai? **Haan**, aur tab jawab wahi letter hai.
- Kya ek letter do baar aa sakta hai? **Haan**, `aa+` theek hai, aur uska prefix `+aa` hai.
- Kya har line valid postfix hai? **Haan.** Kisi operator ka operand gayab nahi, aur kuch bachta nahi.
- Line kitni lambi hai? **Zyada se zyada 4999 characters**, aur saari lines milakar zyada se zyada `2 · 10^5`.

### Operators ke baare me sawaal

- Kya paancho operators binary hain? **Haan.** Yahan unary minus nahi hai, to `-` ke hamesha do operands hain.
- Kya precedence aur associativity maayne rakhte hain? **Nahi**, aur yahi postfix aur prefix ki khoobsurati hai: har operator ki jagah hi tree tay kar deti hai. Precedence sirf tab maayne rakhti hai jab tum **infix** padhte ya likhte ho.
- Kya `ab+` ko `+ab` banna chahiye ya `+ba`? **`+ab`.** Hum expression bachaate hain, sirf uski value nahi.

### Output ke baare me sawaal

- Kya output ki lambai input jitni hai? **Haan.** Na brackets, na spaces, kuch hataaya nahi.
- Kya letters apna order rakhte hain? **Haan.** Postfix, infix aur prefix me operands hamesha usi left-to-right order me aate hain. Sirf operators khisakte hain.
- Kya jawab unique hai? **Haan.** Ek postfix line theek ek tree batati hai, aur ek tree ka theek ek prefix form hota hai.

> **Note:** "Letters apna order rakhte hain" ek muft ka sanity check hai. Agar tumhara output, operators hatane ke baad, wahi letters nahi likhta jo input operators hatane ke baad likhta hai, to tumhara program galat hai. Tests aise bane hain ki ulta ya swap kiya hua jawab is check ko hamesha tod deta hai.

### Tree kya hai?

Har expression ek tree hai. Operator ek node hai jiske do children hain, uske left aur right operands. Letter ek leaf hai. Teeno notations ek hi tree par chalne ke teen tareeke hain:

- **postfix** hai left subtree, right subtree, node;
- **prefix** hai node, left subtree, right subtree;
- **infix** hai left subtree, node, right subtree (aur ise brackets chahiye).

Ye raha `ab+c^` ka tree:

```text
        ^
       / \
      +   c
     / \
    a   b
```

Postfix ise `a b + c ^` ki tarah chalta hai. Prefix ise `^ + a b c` ki tarah chalta hai. To hamara kaam hai: postfix se tree dobara banao, aur use doosre tareeke se chalo. Hum dekhenge ki ek stack ye dono kaam ek pass me karne deta hai, tree ko kabhi draw kiye bina.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ab-        ->   a - b          ->   -ab
```

**Kyun ye example?** Ek operator, aur wo `-` hai, jahan order maayne rakhta hai. Prefix `-ab` hona chahiye, `-ba` nahi. Ye "left pehle, right baad me" ka sabse chhota test hai.

```text
abc*+      ->   a + (b * c)    ->   +a*bc
```

**Kyun ye example?** `+` ka **right** operand poora expression `b * c` hai. Postfix me wo operand `a` aur `+` ke beech baitha hai; prefix me wo end me chala jaata hai. Jo trick sirf padosi characters ko swap karti hai, wo yahan fail hoti hai.

```text
ab+c^      ->   (a + b) ^ c    ->   ^+abc
```

**Kyun ye example?** Ab **left** operand poora expression hai. Isme `^` bhi hai, to padhne wala dekh sakta hai ki power ke liye bhi prefix ko brackets nahi chahiye.

Hum yahi teen lines pehle sample ki tarah use karenge, aur end ka dry run inhi ko follow karta hai.

Kuch observations:

- Postfix me jab hum kisi operator tak pahunchte hain, uske dono operands pehle hi poore ho chuke hote hain, theek uske pehle. Isi wajah se postfix ko stack se padhna aasaan hai.
- Right operand operator ke theek pehle khatam hota hai. Left operand right operand ke shuru hone se theek pehle khatam hota hai.
- Prefix me operator ko un dono tukdon se **pehle** likhna hai. To padhte-padhte hum output left se right nahi likh sakte; tukdon ko tab tak rokna padega jab tak unka operator na aaye.

### Brute force

Sabse seedha idea tree ko follow karta hai. Postfix line ka **aakhri** character root hai. Agar wo letter hai, to line bas wahi letter hai. Agar wo operator hai, to uske theek pehle ka hissa uska right operand hai, aur uske pehle ka hissa left operand. To hum line ko recursion se **ulta** padh sakte hain:

```python
def build(s, i):
    c = s[i]
    if c not in OPS:
        return c, i - 1
    right, j = build(s, i - 1)
    left, k = build(s, j)
    return c + left + right, k
```

`build(s, i)` us expression ki prefix string lautata hai jo index `i` par khatam hota hai, aur wo index jo us expression ke shuru hone se theek pehle hai. Chalo `abc*+` (indexes 0 se 4) par calls draw karte hain:

```text
build(4)  '+'  first needs its right operand, ending at 3
  build(3)  '*'  needs its right operand, ending at 2
    build(2)  'c'  returns ("c", 1)
    build(1)  'b'  returns ("b", 0)
  build(3)  returns ("*bc", 0)
  build(0)  'a'  returns ("a", -1)
build(4)  returns ("+a*bc", -1)
```

Ye sahi hai. Iski dikkatein gehraai aur copying hain. `abcd...++++` jaisi line jisme 2500 operators hon, recursion ko 2500 gehra bana deti hai, jo Python ki default 1000 wali limit se aage hai. Aur ye har operator par nayi string banata hai, jiske baare me hum neeche baat karenge.

### Optimal

Line ko **left se right** padho aur **strings ka stack** rakho. Stack ki har string ek poora operand hai, pehle se prefix me likha hua.

- Ek **letter** length 1 ki string ki tarah push hota hai.
- Ek **operator** `c` do strings pop karta hai: pehle `b` (right operand, sabse baad me push hua), phir `a` (left operand). Wo `c + a + b` push karta hai.
- End me theek ek string bachti hai. Wahi jawab hai.

```python
def to_prefix(s):
    stack = []
    for c in s:
        if c in OPS:
            b = stack.pop()
            a = stack.pop()
            stack.append(c + a + b)
        else:
            stack.append(c)
    return stack[-1]
```

Ye lesson ka postfix evaluator hi hai, ek badlaav ke saath: stack numbers ki jagah strings rakhta hai, aur "operator lagao" ka matlab hai "use uske do operands ke aage likho".

Chalo ise `ab+c^` par haath se chalaate hain, index 0 se. Stack neeche se upar likha hai, to top aakhri entry hai.

```text
index  char  action                          stack
0      a     push "a"                        [a]
1      b     push "b"                        [a, b]
2      +     b = "b", a = "a", push "+ab"    [+ab]
3      c     push "c"                        [+ab, c]
4      ^     b = "c", a = "+ab", push "^+abc" [^+abc]
```

Ek string bachi: `^+abc`. Match karta hai.

Aur `abc*+` par:

```text
index  char  action                          stack
0      a     push "a"                        [a]
1      b     push "b"                        [a, b]
2      c     push "c"                        [a, b, c]
3      *     b = "c", a = "b", push "*bc"    [a, *bc]
4      +     b = "*bc", a = "a", push "+a*bc" [+a*bc]
```

Ek aur chhota case dekhne layak hai, kyunki ye tester ko bewakoof bana sakta hai: `aa-`. Sahi jawab `-aa` hai, aur ulta kiya jawab bhi `-aa` hai. Jab dono operands ek hi letter hon, to swap dikhta hi nahi. To sirf dohraaye letters se bana test swap bug nahi pakad sakta, aur sirf `+` aur `*` se bana test bhi nahi pakadta agar tum sirf values milao. Hamare tests alag letters ko `-`, `/` aur `^` ke saath milaate hain taaki har swap output me dikh jaaye.

> **Note:** Pop order "pehle right" kyun hai? Postfix me right operand sabse baad me likha jaata hai, isliye sabse baad me push hota hai, isliye top par hota hai. Ye wahi niyam hai jo postfix evaluate karne ka hai. Prefix scoring wali samasya se fark sirf direction ka hai: wahan hum prefix ko right se padhte the aur top par **left** operand tha; yahan hum postfix ko left se padhte hain aur top par **right** operand hai.

Ek left-to-right pass tree ko sahi kyun banata hai? Ye raha wo daava jise hum sach rakhte hain: `s[0..i]` padhne ke baad, stack un poore expressions ke prefix forms rakhta hai jo milkar `s[0..i]` banate hain, left se right order me, aakhri wala top par. Shuru me stack khaali hai, aur `s[0..-1]` bhi khaali hai, to ye sach hai. Ek letter apne aap me poora expression hai; use push karne se wo right me, top par, jud jaata hai. Index `i` ka operator apne theek pehle ke do poore expressions ka hai; daave ke hisaab se wo top ki do entries hain, right wala top par; unhe `c + a + b` se badalne par ek poore expression ka prefix milta hai jo `i` par khatam hota hai. End me poori line ek poora expression hai, to ek string bachti hai, aur wo poori line ka prefix hai.

Ek galat mod jo dekhne layak hai: "prefix bas ulta likha postfix hai".

```python
print(s[::-1])
```

`ab+` ke liye ye `+ba` print karta hai, `+ab` nahi. Line ulti karne se har operator apne operands ke aage aa to jaata hai, par har left-right jodi bhi palat jaati hai. `+` aur `*` ke liye value wahi rehti hai; expression wahi nahi rehta. Aur `ab-` ke liye ye `-ba` print karta hai, jo `b - a` hai, ek alag value. **Seekh: do notations jo "aaine ki parchhai" hain, wo tree walk ki parchhai hain, string ki nahi; sirf operator ki jagah nahi, operands ka order bhi check karo.**

Doosra galat mod: dono operands pop karke unhe usi order me likhna jis order me wo stack se nikle:

```python
first = stack.pop()
second = stack.pop()
stack.append(c + first + second)
```

Pehla pop **right** operand hai, to ye right ko left se pehle likhta hai. Ye bilkul wahi galat output deta hai jo string ulti karne se aata hai, jo ye samajhne ka achha tareeka hai ki ulta karne wali trick kyun fail hoti hai.

Teesra galat mod: "har operand ek letter hai, to har operator ko bas do jagah left khisaka do". `ab+` ke liye ye `+ab` deta hai, sahi. `abc*+` ke liye ye `*` ko `b` se pehle le jaata hai, `a*bc+` banta hai, phir `+` ko do jagah left khisakata hai, `a*+bc` banta hai. `+` ka right operand `*bc` hai, teen characters, ek nahi. **Operands poore expressions hain, characters nahi.**

### Stack kitni copying karta hai?

Har join `1 + |a| + |b|` lambai ki nayi string banata hai. `ab+c+d+e+...` jaisi chain me left operand har step 2 se badhta hai, to `L` lambai ki line ke liye kul copying lagbhag `1 + 3 + 5 + ... ≈ L^2 / 4` characters hai. `L ≤ 4999` ke saath ye har line ke lagbhag 6 million characters hain, aur kul input zyada se zyada `2 · 10^5` characters hai, to worst case me lagbhag `2.5 · 10^8` saadi character copies. Ye har language me tez hai, kyunki string copy karna ek machine-level block copy hai.

Agar lines bahut lambi hoti, maan lo `10^6` characters, to ye bahut dheema hota. Tab hum tree banaate (har operator apne left aur right operand ka index yaad rakhta) aur ek walk se prefix likhte. C version theek yahi karta hai, kyunki C me strings ka aasaan stack nahi hai; ye is chapter ki agli samasyaon ki achhi jhalak hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **right** operand pehle pop karte hain? Haan: `b = pop()`, phir `a = pop()`.
- Kya hum **operator, left, right** likhte hain? Haan: `c + a + b`.
- Kya akela letter sambhala gaya? Haan: wo push hota hai aur wahi jawab hai.
- Kya output input jitna lamba hai? Haan, har character ek baar use hota hai.

[[code-tabs]]

C++ me do pop hui strings copy nahi, move hoti hain, aur joined string pehle apna size reserve karti hai, to har join har character ko ek baar copy karta hai. C me hum tree arrays me banaate hain: `lft[i]` aur `rgt[i]` index `i` wale operator ke operands ke indexes hain, aur ek explicit stack node, phir left subtree, phir right subtree likhta hai. Stack se "left pehle, right baad me" paane ke liye right child pehle push hota hai.

Dekho ye hissa kitna chhota hai. Asli kaam poore tukdon ke stack ko dekhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har operator par hum dekhte hain ki wo stack se kaunsi do strings leta hai aur kaunsi string wapas push karta hai.

[[visual:signal-cabin-dry-run]]

### Ise test kaise karein?

Teen jaldi wale checks lagbhag har bug pakad lete hain:

- `ab-` ko `-ab` dena chahiye. Ulta ya swap kiya jawab `-ba` deta hai.
- Input aur output se operators hatao: letters wahi hone chahiye, usi order me.
- Dono forms ko chhote numbers ke saath evaluate karo (maan lo `a = 7`, `b = 2`, `c = 3`), postfix evaluator aur prefix evaluator se. Values match honi chahiye.

### Time complexity kya hai?

Strings ka stack har character par ek push ya ek join karta hai. Har join apne do operands copy karta hai, to `L` lambai ki line ke liye worst case me Time complexity `O(L^2)` hai, aur balanced trees ke liye `O(L)`. Yahan ki limits ke saath (har line zyada se zyada 4999 characters) ye tez hai. C version ka tree walk hamesha `O(L)` hai.

### Space complexity kya hai?

Tree version ke liye `O(L)`. String stack bhi kisi bhi pal zyada se zyada `O(L)` characters rakhta hai, kyunki stack ki strings expression ke alag-alag hisse hain.

### Dilchasp observations

- Letters ek doosre ke relative kabhi nahi khisakte. Postfix, prefix aur infix ke beech badalna sirf operators ko khisakata hai (aur infix ke liye brackets jodta hai).
- Left se padha postfix aur right se padha prefix ek hi stack use karte hain, ulte pop orders ke saath.
- Prefix line ko ulta karne par **mirror** tree ki postfix line milti hai, jahan har left aur right operand swap ho gaya hai. Isiliye ulta karne wali trick `-`, `/` aur `^` ke liye galat hai.

### Aam galtiyan

- String ko ulta karna.
- Operands ko pop order me likhna (right ko left se pehle).
- Operators khisakate waqt operands ko akele characters maanna.
- Lambi line ke end se recursion karna aur Python ki default recursion limit paar karna.
- Line-based reader se lines padhna aur end me bacha hua carriage return rakhna, jo phir operand ki tarah push ho jaata hai.
- Jawab ko baar-baar aage insert karke banana, jo har step par poore jawab ko copy karta hai.

### Hamare tests kaunse edge cases check karte hain

Ek akela letter, sirf ek letter wali lines (`aaa+-` jaisi, jahan swap chhup sakta hai), lambi left chains `ab+c+d+...`, lambi right chains `abcd...+++`, sirf `-`, `/` aur `^` wali lines (jahan koi bhi swap matlab badal deta hai), aur ek saath 10000 chhoti lines.

### Interview follow-ups

- "Prefix ko postfix me badlo." Prefix ko right se padho; `a` (left, top par) aur phir `b` pop karo; `a + b + c` push karo.
- "Postfix ko poore brackets wale infix me badlo." Uski jagah `"(" + a + c + b + ")"` push karo.
- "Kam se kam brackets ke saath infix print karo." Usme precedence aur associativity chahiye; ye agli samasyaon me se ek hai.
- "Bahut lambi lines ke liye bhi ise linear banao." Indexes se tree banao aur use ek baar chalo, jaise C version karta hai.
- "Gino kitne operators ka left operand khud ek operator hai." Har string ke saath uske root ka type rakho; ginti usi stack ka by-product hai.
- "Spaces se alag multi-letter names ke liye karo." Pehle spaces par split karo; stack ko farak nahi padta ki token kitna lamba hai.

**Reflection ek naye idea ko purane se jodta hai: numbers ka stack expression evaluate karta hai; wahi strings ka stack use dobara likhta hai. Postfix, prefix aur infix ek tree ki teen walks hain, aur stack chalte-chalte tree dobara banaane ka tareeka hai.**
