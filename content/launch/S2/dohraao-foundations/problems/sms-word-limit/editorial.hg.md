## Samasya

**Har message single spaces wale shabdon ki ek line hai. Use greedy tareeke se zyada se zyada 160 characters ke SMS parts me kaatna hai, kabhi shabd tode bina, part ke andar shabdon ke beech ek space ke saath, aur parts ki ginti print karni hai.**

```text
Input                                         Output
2                                             2
<a message of 188 characters, 34 words>       1
OK
```

Pehla message ek part ko theek 160 characters se bharta hai, aur aakhri 4 shabd 27 characters ka doosra part banate hain. `OK` ek part me aa jaata hai. (Asli samples statement ke neeche hain; lambi lines yahan chhoti karke dikhayi hain.)

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ka doosra kadam "plan" hai, par galat padhe niyam par bana plan bekaar hai, isliye pehle niyam pakka karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Input **poori lines** hai. Message me spaces hain, isliye shabd-dar-shabd padhne se messages ke beech ki line breaks kho jaayengi.
- Part ke andar do shabd **ek space** se jude hain, aur wo space **gina jaata hai**.
- Part **theek 160** characters ka ho sakta hai. Sirf **160 se zyada** hone par naya part banta hai.
- Kaatna **greedy** hai: abhi wale part ko kram se jitna ho sake bharo.
- Do parts ke beech ka space **nahi gina jaata**: naya part khud shabd se shuru hota hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int countParts(const vector<string>& words) {
    // parts = 1, length = size of the first word
    // for every next word: fits with its space? add it; else start a new part with it
}

int main() {
    // read t, then eat the rest of the first line
    // for each message: read the whole line, split it into words, print countParts(words)
    return 0;
}
```

### Input ke baare me sawaal

- Kya message khaali ho sakta hai? **Nahi**. Usme kam se kam ek shabd hai.
- Kya koi shabd 160 se lamba ho sakta hai? **Nahi**. To har shabd apne akele part me aa jaata hai.
- Kya lagaataar do spaces ho sakte hain? **Nahi**, sirf single spaces, aur kisi bhi sire par space nahi.
- Kya shabdon me digits aur punctuation ho sakte hain? **Haan**: `7:15`, `Rs.500` aur `Dhanyavaad!` bhi shabd hain. Sirf unki lambai maayne rakhti hai.

### Padhne ke baare me sawaal

- C++ me `cin >> t` ke baad line 1 ka baaki hissa (bas newline) abhi bacha hai. Turant `getline` ek **khaali** string lautata hai. Use pehle kha lena zaroori hai.
- Java me `in.nextInt()` `t` padhta hai, aur phir `in.nextLine()` agli poori line deta hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
"OK"   ->  1
```

**Kyun ye example?** Sabse chhota message: ek shabd, ek part.

```text
a message of exactly 160 characters   ->  1
```

**Kyun ye example?** Ye theek seema par baitha hai. "Zyada se zyada 160" ka matlab ye ek part me aata hai. `<=` ki jagah `<` 2 deta hai.

```text
two words of 80 letters each          ->  2
```

**Kyun ye example?** `80 + 1 + 80 = 161`. Space ke bina `80 + 80 = 160` fit lagta hai. Jodne wala space hi doosre shabd ko bahar dhakelta hai.

Kuch observations:

- Hume kabhi part ka text nahi chahiye, sirf uski **lambai**. Ek number `length` abhi wale part ko bata deta hai.
- Khaali na ho aise part me shabd `w` jodne se lambai `length + 1 + len(w)` ho jaati hai. `1` jodne wala space hai.
- `w` se naya part shuru karne par lambai `len(w)` hoti hai, aage koi space nahi.
- Ye "story to code" hai: kahani niyam deti hai, aur code shabdon par ek loop ke andar ek `if` hai.

### Brute force

Har part ko sach me string ki tarah banao, aur jab juda text 160 characters se aage jaaye to naya shuru karo:

```python
for w in words:
    candidate = w if current == "" else current + " " + w
    if len(candidate) <= 160:
        current = candidate
    else:
        parts.append(current)
        current = w
```

Ye sahi hai aur is par bharosa karna aasan hai, kyunki ye wahi karta hai jo phone karta hai. Par `current + " " + w` har baar poora part copy karta hai: har shabd par 160 characters tak. Ye chalta hai, phir bhi aisa text banata hai jise koi nahi padhta.

### Optimal

Sirf lambai rakho. `parts = 1`, `length = len(words[0])`. Har agle shabd `w` ke liye: agar `length + 1 + len(w) <= 160`, to jodo: `length += 1 + len(w)`. Warna `parts += 1` aur `length = len(w)`.

Chalo message "Bhaiya, kal ki train 2 ghante late hai. ..." (sample 1, message 3) par haath se chalate hain, shabd 0 se shuru karke:

- Shabd 0, `Bhaiya,`: `length = 7`, `parts = 1`.
- Har agla shabd apni lambai plus 1 jodta hai. Shabd `raat` (shabd 29) ke baad lambai theek `160` hai. Ye phir bhi fit hai, kyunki `160 <= 160`.
- Shabd 30, `ko`: `160 + 1 + 2 = 163 > 160`. Naya part: `parts = 2`, `length = 2`.
- Shabd `hi`, `banayein.` aur `Dhanyavaad!` aaram se fit hote hain. Doosra part 27 characters ka hai.
- `2` print karo.

Ek galat mod jo dekhne layak hai: C++ me `cin >> t;` ke baad `getline(cin, line);` pehle ek khaali line padhta hai. Code uske liye `0` print karta hai, phir har jawab ek message peeche chalta hai. **Seekh: jab problem numbers aur poori lines dono mila de, to pehle `getline` se pehle number wali line ka baaki hissa kha lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya check me jodne wala space shaamil hai, `length + 1 + len(w)`? Haan.
- Kya check `<= 160` hai, taaki theek 160 ka part fit ho? Haan.
- Kya naya part `length = len(w)` se shuru hota hai, bina space ke? Haan.
- Kya C++ me messages padhne se pehle pehli line ka baaki hissa kha liya gaya? Haan.
- Kya Java code har message `nextLine()` se padhta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har baar jab naya SMS part shuru hota hai, aur har print hui ginti.

[[visual:sms-word-limit-dry-run]]

### Time complexity kya hai?

Har shabd ek baar dekha jaata hai, `O(1)` kaam ke saath, isliye Time complexity saare messages ki `O(total length)` hai: zyada se zyada `5·10^5` characters.

### Space complexity kya hai?

Ek line aur uske shabdon ke liye `O(L)`. Ginti khud do numbers leti hai.

### Dilchasp observations

- Jawab sirf shabdon ki lambai par nirbhar hai, letters par kabhi nahi.
- Yahan greedy sahi hai kyunki niyam khud greedy hai: phone agla part shuru karne se pehle har part bharta hai.
- Space us shabd ka hai jo **joda** jaata hai, us shabd ka nahi jo part shuru karta hai. Yahi ek idea har special case hata deta hai.

### Aam galtiyan

- Jodne wala space bhoolna, jisse parts asal se chhote lagte hain.
- `< 160` likhna, jo theek 160 wale part ko tod deta hai.
- Naye part ki shuruaat me space ginna.
- C++ me `cin >> t` ke baad `getline` wala jaal.
- `cin >>` se shabd-dar-shabd padhna aur ye kho dena ki har message kahan khatam hota hai.

### Hamare tests kin edge cases ko jaanchte hain

Ek shabd ka message, theek 160 characters ka message, theek 159 aur 160 characters ke parts, 160 characters ke shabd, kai ek-letter shabd, shabdon me digits aur punctuation, aur kai lambe messages.

### Interview follow-ups

- "Parts khud print karo." Har part ka shuru wala shabd rakho, aur part band hone par shabd jodo.
- "Har part ke ant me ` (1/3)` jaisa counter aata hai." Ab har part ki jagah kul parts ki ginti par nirbhar hai: kul ka andaaza lagao, phir se gino, aur tab tak dohraao jab tak andaaza na ruke.

**Reflection naye idea ko purane se jodta hai: poori lines padhna aur unhe shabdon me todna string chapter ka auzaar hai, aur parts ka counter wahi chalti lambai ka idea hai jo ek ladi me hota hai.**
