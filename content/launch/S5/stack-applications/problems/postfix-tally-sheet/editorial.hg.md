## Samasya

**Har expression postfix me likha hai: operator apne do operands ke baad aata hai. Stack se uski value nikaalo.**

```text
Input          Output
2              20
5              -5
8 3 - 4 *
3
2 7 -
```

`8 3 -` matlab `8 - 3 = 5`, aur `5 4 *` matlab 20. `2 7 -` me value `2 - 7 = -5` hai, 5 nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal code tay karte hain: "`-` ka left operand kaunsa number hai?" aur "value kitni badi ho sakti hai?".

Chalo statement ko uske **key hisson** me todte hain:

- Postfix me operator apne **theek pehle ki do values** par kaam karta hai. Wo values seedhe numbers bhi ho sakti hain ya pehle ke operators ke results bhi.
- Yahan **brackets nahi** hain aur **precedence** ke niyam bhi nahi. Tokens ka order hi sab kuch batata hai.
- `-` **symmetric nahi** hai: `a b -` ka matlab `a - b`.
- Expression hamesha **sahi** hai, to hume kabhi do se kam values wala operator nahi milega.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long evaluatePostfix(const vector<string>& tokens) {
    // walk the tokens left to right with a stack of values
    // return the one value left at the end
}
```

### Input ke baare me sawaal

- Kya expression ek akela number ho sakta hai? **Haan**, `k = 1`.
- Kya numbers 0 ho sakte hain? **Haan.** Kya input me wo negative ho sakte hain? **Nahi**, par results ho sakte hain.
- Value kitni badi ho sakti hai? **`10^18` tak**, to 64-bit integers.
- Kya tokens spaces se alag hain? **Haan**, single spaces.

### Output ke baare me sawaal

- Har expression ke liye ek line? **Haan.**
- Kya jawab negative ho sakta hai? **Haan**, jaise `0 10000 -` matlab `-10000`. Minus sign print karo.
- Kya jawab hamesha poora number hai? **Haan.** Division nahi hai, to har value integer hi rehti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
10 3 -   ->  7
```

**Kyun ye example?** Ye order tay karta hai: jo value **pehle** aayi wo left operand hai. Jo plan -7 de wo galat hai.

```text
9 5 - 2 -   ->  2        9 5 2 - -   ->  6
```

**Kyun ye example?** Wahi numbers aur wahi operators alag jawab dete hain. Pehla `(9 - 5) - 2` hai, doosra `9 - (5 - 2)`. Postfix bina brackets ke grouping sambhaal leta hai.

```text
1 2 3 4 + + +   ->  10
```

**Kyun ye example?** Pehle operator se pehle chaar values intezaar karti hain. Plan ko kitni bhi intezaar karti values rakh paani chahiye, sirf do nahi.

Kuch observations:

- Jab operator aata hai, use **do sabse nayi values chahiye jo abhi bhi intezaar me hain**. Sabse nayi intezaar karti value hi sabse pehle chahiye. Ye LIFO hai, to **stack** fit hota hai.
- Operator ke kaam ke baad uska result ek nayi intezaar karti value hai, bilkul number ki tarah.

### Brute force

Bina stack ke, hum ek chhota kadam dohra sakte hain: list me **pehla** operator dhoondho. Uske theek pehle ke do tokens numbers hi honge, to teeno tokens ko unki value se badal do.

```text
8 3 - 4 *   ->   5 4 *   ->   20
```

Ye sahi hai, par har kadam list scan karta hai aur nayi list banata hai. `k` tokens ke liye ye `O(k^2)` hai. `2 · 10^5` tokens ke ek lambe expression ke liye ye bahut dheema hai.

### Optimal

Values ke stack ke saath tokens par ek baar chalo:

- **number**: use push karo;
- **operator**: `b` pop karo, phir `a` pop karo, `a op b` push karo.

```python
def evaluate_postfix(tokens):
    st = []
    for tok in tokens:
        if tok in ("+", "-", "*"):
            b = st.pop()
            a = st.pop()
            st.append(a + b if tok == "+" else a - b if tok == "-" else a * b)
        else:
            st.append(int(tok))
    return st[-1]
```

Chalo `8 3 - 4 *` haath se chalate hain. Stack neeche se upar banaya hai.

```text
8    push              [8]
3    push              [8, 3]
-    b = 3, a = 8      [5]
4    push              [5, 4]
*    b = 4, a = 5      [20]
end  answer 20
```

Ek galat mod jo dekhne layak hai: `a` pehle pop karna. Pehle pop ko `a` naam dena natural lagta hai. Tab `10 3 -` `3 - 10 = -7` nikaalta hai. `+` aur `*` is bug ko chhupa dete hain, kyunki unka order maayne nahi rakhta. **Seekh: stack ka top wo value hai jo sabse baad me aayi, isliye wahi right operand hai.**

Doosra jaal type ka hai. Saare numbers zyada se zyada `10^4` hain, par `5000 4000 * 3000 *` pehle hi `6 · 10^10` hai. `int` ke saath product `2147483647` ke paar ghoom jaata hai. C++ aur C me `long long`, Java me `long`, aur JavaScript me `BigInt` lo, jiske saadhaaran numbers sirf `2^53` tak exact hain.

> **Note:** Java me tokens `String` objects hain. `tok == "+"` objects ko milata hai, text ko nahi, aur input se padhe token ke liye false hai. Hamesha `tok.equals("+")` likho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya **pehla** pop **right** operand hai? Haan.
- Kya stack ki values **64-bit** hain? Haan.
- Kya ek token wala expression sambhla hai? Haan: ek push, aur jawab wahi number.
- Kya hum tokens ko **text** ki tarah milate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: numbers stack par tab tak intezaar karte hain jab tak koi operator unhe use na kare.

[[visual:postfix-tally-dry-run]]

### Time complexity kya hai?

Har token zyada se zyada ek baar push hota hai aur zyada se zyada ek baar pop, to har expression ke liye `O(k)`. Kul Time complexity `O(K)` hai, jahan `K ≤ 2 · 10^5` tokens ki kul ginti hai.

### Space complexity kya hai?

Jab saare numbers pehle aate hain (`1 2 3 4 + + +`) to stack har number rakh sakta hai, to `O(k)`.

### Dilchasp observations

- Sahi postfix expression me operators se theek ek number zyada hota hai, isliye theek ek value bachti hai.
- Kisi bhi pal stack ka size hai "ab tak ke numbers minus ab tak ke operators". Har number ek intezaar karti value jodta hai, aur har operator do intezaar karti values ko ek bana deta hai.
- Compilers tumhare infix code ko chalane se pehle kuch-kuch postfix jaisa bana dete hain.

### Aam galtiyan

- Left operand pehle pop karna.
- `int` values.
- Java strings par `==`.
- Spaces ki jagah characters par todna, jo `4000` jaise number ko chaar tokens me tod deta hai.

### Hamare tests kaunse edge cases jaanchte hain

Akela number, `0`, negative jawab, `-` ki dono groupings, theek `10^18` ki value, `199999` tokens ka expression jisme stack `10^5` tak badhta hai, aur bahut saare chhote expressions.

### Interview follow-ups

- "Division jodo." Poochho ki negative numbers ko wo kaise round karta hai; C++ aur Java zero ki taraf kaatte hain, Python ka `//` neeche round karta hai.
- "Check karo ki expression sahi hai ya nahi." Fail karo jab kisi operator ko do se kam values milein, ya jab stack theek ek value ke saath khatam na ho.

**Reflection: postfix ko precedence ke niyam nahi chahiye kyunki tokens ka order hi kaam ka order hai. Stack bas yaad rakhta hai ki kaunse results abhi intezaar me hain.**
