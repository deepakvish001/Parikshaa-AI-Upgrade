## Samasya

**Hume `n` poori lines milti hain. Kuch khaali hain, kuch me spaces hain. Har line ki lambai print karo, phir sabse lambi line khud (tie par pehli). Function `buildReport(lines)` likho.**

```text
Input                    Output
4                        8
Tea at 5                 0
                         20
Dal  rice  and  curd     21
Mess closed on Sunday    Mess closed on Sunday
```

`Tea at 5` me 8 characters hain, kyunki uske 2 spaces bhi gine jaate hain. Doosri line khaali hai, to 0. `Dal  rice  and  curd` me 20: double spaces bhi ginte hain. Sabse lambi line aakhri wali hai, 21 characters ki, aur wo end me print hoti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Text input me pehla sawaal hamesha yahi hai: input words me aata hai ya poori lines me? Ye samasya poori tarah lines ke baare me hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur phir `n` **poori lines** milti hain. Line **khaali** ho sakti hai, aur usme **kahin bhi spaces** ho sakte hain.
- Line ki **lambai** me **har character** ginta hai, spaces bhi.
- Lambaiyon ke baad hum **sabse lambi line khud** print karte hain, bilkul waise hi jaise di gayi thi, shuru ke spaces samet.
- **Tie** par **pehli** sabse lambi line jeetti hai.
- Function **poora output ek string** ki tarah lautata hai, aur program use **ek baar** print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string buildReport(const vector<string>& lines) {
    // for each line: add its length and '\n'
    // remember the first longest line
    // at the end: add that line and '\n'
}
```

Har detail abhi nahi pata. Par ye pata hai ki andar kya jaata hai (lines ki list), bahar kya aata hai (ek badi string), aur ye ki "ab tak ki sabse lambi line" ke liye ek variable chahiye.

### Lines ke baare me sawaal

- Kya line khaali ho sakti hai? **Haan.** Uski lambai 0 hai, aur wo 0 bhi print karna hai.
- Kya line spaces se shuru ho sakti hai? **Haan.** Wo ginte hain.
- Kya do spaces ek saath ho sakte hain? **Haan.** Dono ginte hain.
- Kya line space par khatam ho sakti hai? **Nahi.**
- Kitni lines? **10^5 tak**, aur kul milakar 700000 characters tak.

### Output ke baare me sawaal

- Output me kitni lines? **`n + 1`**: `n` lambaiyan aur ek line aur.
- Agar har line khaali ho to? Tab sabse lambi line bhi khaali line hai, aur output ki aakhri line **khaali** hogi.

> **Note:** Poori lines padhna is samasya ka dil hai. C++ me `cin >> n` pehli line ka end intezaar me chhod deta hai. Use khatam karne ke liye ek baar `getline` bulao, phir har line ke liye `getline`. Java me `BufferedReader.readLine()` pehle se ek poori line deta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Tea at 5 / (empty) / Dal  rice  and  curd / Mess closed on Sunday
->  8, 0, 20, 21, then "Mess closed on Sunday"
```

**Kyun ye example?** Isme ek khaali line aur double spaces hain. Jo hal lines ki jagah words padhta hai, uska yahan har number galat aata hai.

```text
abc / xyz / mno   ->  3, 3, 3, then "abc"
```

**Kyun ye example?** Har line ki lambai barabar hai. Jawab sirf tie ka niyam tay karta hai: pehli line.

```text
     x / abcde   ->  6, 5, then "     x"
```

**Kyun ye example?** Sirf ek letter wali line sabse lambi hai, uske 5 shuru ke spaces ki wajah se. Print hui line me wo spaces rehne chahiye.

Hum pehle example ko haath se chalayenge. Usme har tarah ki line hai.

Kuch observations:

- Lambai bas string ka size hai. Haath se ginne ko kuch nahi.
- Pehli sabse lambi line ke liye `best` rakho aur use sirf tab badlo jab koi line **strictly** lambi ho.
- `best` ke liye khaali string ek surakshit shuruaat hai: har line kam se kam utni lambi hai.

### Brute force

Pehla idea: lines par ek baar chalo aur sabse badi lambai dhoondho. Phir dobara chalo aur us lambai wali pehli line lo.

```python
top = max(len(s) for s in lines)
first = next(s for s in lines if len(s) == top)
```

Ye sahi hai. Par ye lines par do baar chalta hai, aur end tak har line memory me rakhni padti hai. Hum ise ek hi baar chalkar kar sakte hain.

### Optimal

Lines par ek baar chalo. Har line ke liye uski lambai aur ek new line jawab me jodo. Phir use `best` se compare karo.

```python
def build_report(lines):
    out = []
    best = ""
    for line in lines:
        size = len(line)
        out.append(str(size))
        if size > len(best):
            best = line
    out.append(best)
    return "\n".join(out) + "\n"
```

Jawab ek hi jagah banta hai aur ek baar print hota hai. C++ me hum ek `string` me `+=` se jodte hain. Java me ek `StringBuilder` me `append` karte hain. Python me tukde ek list me jama karke `join` karte hain. 10^5 lines ke saath har lambai alag se print karna, `endl` ya `System.out.println` se, end me ek print se kaafi dheema ho sakta hai.

Chalo pehle sample par haath se chalate hain, line 0 se shuru karke:

- Line 0, `Tea at 5`: size 8. `8 > 0`, to `best = "Tea at 5"`.
- Line 1, khaali: size 0. `0 > 8`? Nahi.
- Line 2, `Dal  rice  and  curd`: size 20. `20 > 8`, to `best` ye line ban jaati hai.
- Line 3, `Mess closed on Sunday`: size 21. `21 > 20`, to `best` ye line ban jaati hai.
- Loop ke baad: `best` jodo. Output hai `8 0 20 21` aur phir `Mess closed on Sunday`.

Ek galat mod jo dekhne layak hai: har line `cin >> line` se padhna. Wo ek **word** padhta hai. Pehle sample par wo `Tea`, phir `at`, phir `5`, phir `Dal` padhta hai, aur `3 2 1 3` print karta hai. Khaali line to kabhi dikhti hi nahi. **Seekh: jab spaces ya khaali lines maayne rakhen, to lines padho, words nahi.**

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- C++ me kya `cin >> n` ke turant baad ek `getline` hai?
- Kya `best` khaali string se shuru hota hai?
- Kya comparison strict `>` hai, taaki tie par pehli sabse lambi line bani rahe?
- Kya jawab ek string me banta hai aur ek baar print hota hai?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har lambai, aur har baar jab `best` badalta hai.

[[visual:line-lengths-dry-run]]

### Time complexity kya hai?

Hum har line ko ek baar dekhte hain, aur uski lambai lena aur number jawab me jodna jaldi hota hai. Line ko `best` me copy karne ka kharch uski lambai hai, har line ke liye zyada se zyada ek baar. To Time complexity `O(total characters)` hai.

### Space complexity kya hai?

`O(total characters)`: lines rakhi jaati hain, aur jawab me har line ke liye ek chhota number plus ek line hai.

### Dilchasp observations

- Saari mushkil padhne me hai. Logic arrays wala "max, tie par pehla" pattern hi hai.
- Khaali line bhi asli line hai. Uski lambai hoti hai, aur wo jawab bhi ban sakti hai.
- Output ek string me banakar ek baar print karna wahi aadat hai jo ye chapter sikhata hai.

### Aam galtiyan

- `cin >> line` se padhna, jo words padhta hai aur khaali lines chhod deta hai.
- `cin >> n` ke baad `getline` bhool jaana, jisse pehli padhi gayi "line" pehli line ka khaali baaki hissa hoti hai.
- Characters ki jagah words ginna.
- `>=` lagana, jo aakhri sabse lambi line rakhta hai.
- Print hone wali sabse lambi line ke spaces kaat dena.

### Hamare tests kaunse edge cases jaanchte hain

Ek khaali line, har line khaali, pehle khaali line, sab lines ka tie, shuru ke spaces, spaces ki lambi kataar, 1000 characters ki lines, aur 10^5 chhoti lines.

### Interview follow-ups

- "Sabse chhoti non-empty line print karo." Wahi walk, `<` ke saath aur ye check ki line khaali nahi hai.
- "Saari sabse lambi lines print karo." Ek walk me best lambai rakho, phir dobara chalo.

**Reflection naye idea ko purane se jodta hai: line bas ek string hai, aur sabse lambi line max pattern hai, bas padhte waqt har space bacha rahe.**
