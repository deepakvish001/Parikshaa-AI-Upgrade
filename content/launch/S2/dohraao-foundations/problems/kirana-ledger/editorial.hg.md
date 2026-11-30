## Samasya

**Dukaan ke ledger me `n` lines hain, "+ amount item" (paisa aaya) ya "- amount item" (paisa gaya). 0 se shuru karke aakhri balance print karna hai, jise 64 bits chahiye, aur sabse bade ek kharche ka item, tie par pehla, ya kuch kharch na hua ho to `NONE`.**

```text
Input            Output
6                -630
+ 2000 sales     rice
- 450 sugar
- 1200 rice
+ 300 milk
- 1200 oil
- 80 salt
```

Balance `2000 - 450 - 1200 + 300 - 1200 - 80 = -630` hai. Sabse bada kharcha 1200 hai, jo rice aur oil dono ka hai, aur rice pehle aata hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ka pehla kadam: anjaan kya hain? Yahan **do** hain, ek number aur ek shabd, aur dono ka apna jaal hai.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Har line ke **teen hisse** hain: sign, amount aur item ka naam.
- `+` balance me **jodta** hai aur `-` **ghatata** hai. Balance **0** se shuru hota hai aur **0 se neeche** ja sakta hai.
- Doosra jawab sirf **`-` lines** dekhta hai, yaani kharche. Badi `+` line uske liye maayne nahi rakhti.
- Tie par **pehla** kharcha jeetta hai. Bilkul kharcha na ho to hum `NONE` print karte hain.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read n
    // balance = 0 (64-bit), bestSpend = 0, bestItem = "NONE"
    // for each line: read sign, amount, item
    //     add or subtract amount
    //     if it is a spend and amount > bestSpend: remember amount and item
    // print balance, then bestItem
    return 0;
}
```

### Numbers ke baare me sawaal

- Ek amount kitna bada? **10^9 tak**.
- Balance kitna bada ho sakta hai? `10^9` ki `3·10^4` lines `3·10^13` hain. Ye `2^31 - 1 ≈ 2.1·10^9` se bahut upar hai, isliye balance ko **64 bits** chahiye: `long long` ya `long`.
- Kya balance negative ho sakta hai? **Haan**.

### Lines ke baare me sawaal

- Kya item ke naam me spaces ho sakte hain? **Nahi**. Wo ek lowercase shabd hai, isliye teeno hisse teen words ki tarah padh sakte hain.
- Kya ek hi item kai baar aa sakta hai? **Haan**. Hum akeli entries milate hain, har item ka total nahi.
- Kya koi `-` line na ho, aisa ho sakta hai? **Haan**. Tab item `NONE` hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
+ 1000000000 wholesale
+ 1000000000 wholesale
+ 1000000000 diwali      ->  3000000000, NONE
```

**Kyun ye example?** Balance `2^31 - 1` se aage nikal jaata hai, isliye `int` palat kar negative ho jaayega. Aur koi kharcha nahi, to item `NONE` hai.

```text
+ 5000 sales
- 300 tea                ->  4700, tea
```

**Kyun ye example?** Sabse badi **line** `+ 5000` hai, par wo kharcha nahi. Jawab `tea` hona chahiye.

```text
- 70 dal
- 70 soap                ->  -140, dal
```

**Kyun ye example?** Do kharchon me tie. Pehla, `dal`, rehna chahiye.

Kuch observations:

- Ye ek loop me do purane patterns hain: **chalta jod** aur **max with index** (yahan: max with naam). Dono arrays chapter me the, aur dono is chapter ki mistake diary me aate hain.
- Jod ka jaal **overflow** hai: S1 ka niyam kehta hai "10^5 bade values ka jod 64-bit me jaata hai".
- Max ka jaal **filter** hai: sirf `-` lines hissa leti hain. `best_spend` ko 0 se shuru karna safe hai kyunki har amount kam se kam 1 hai.

### Brute force

Pehla pass: balance jodo. Doosra pass: sabse bada kharcha amount dhoondho. Teesra pass: us amount wala pehla kharcha dhoondho.

```python
spends = [amount for sign, amount, item in rows if sign == "-"]
answer = "NONE"
if spends:
    top = max(spends)
    for sign, amount, item in rows:
        if sign == "-" and amount == top:
            answer = item
            break
```

Ye sahi hai aur phir bhi `O(n)` hai, par ye ledger par teen baar chalta hai aur saari rows memory me rakhta hai. Tie par pehle wala niyam `break` me chhupa hai.

### Optimal

Ek pass. Har line par: `+` ke liye `balance += amount`, `-` ke liye `balance -= amount`. Phir, agar line `-` hai aur `amount > best_spend`, to `best_spend = amount` aur `best_item = item`. Strict `>` barabar kharchon me pehle ko rakhta hai.

Chalo sample par haath se chalate hain, line 0 se shuru karke:

- Line 0, `+ 2000 sales`: balance `2000`. Kharcha nahi.
- Line 1, `- 450 sugar`: balance `1550`. `450 > 0`, to best sugar hai, 450.
- Line 2, `- 1200 rice`: balance `350`. `1200 > 450`, to best rice hai.
- Line 3, `+ 300 milk`: balance `650`.
- Line 4, `- 1200 oil`: balance `-550`. `1200 > 1200` false hai, to rice hi rehta hai.
- Line 5, `- 80 salt`: balance `-630`.
- `-630` aur `rice` print karo.

Ek galat mod jo dekhne layak hai: Java me `int balance` pehle sample par theek lagta hai, kyunki wahan har value chhoti hai. `+ 1000000000` ki teen entries par ye `-1294967296` print karta hai. **Seekh: type constraints se chuno, sample se nahi; code likhne se pehle sabse badi mumkin value likh lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya balance C++ me `long long` aur Java me `long` hai? Haan.
- Kya amount bhi 64-bit me padha gaya, taaki `-amount` safe rahe? Haan.
- Kya sirf `-` line hi sabse bada kharcha badalti hai? Haan.
- Kya tulna strict `>` hai? Haan.
- Kya `best_item` `NONE` se shuru hota hai, khaali string se nahi? Haan.
- Java me kya sign ko `equals` se milate hain, `==` se nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har line ke baad balance, aur har baar jab sabse bada kharcha badalta hai.

[[visual:kirana-ledger-dry-run]]

### Time complexity kya hai?

Ek pass, har line par `O(1)` kaam, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: balance, sabse bada amount aur ek item ka naam.

### Dilchasp observations

- Do jawab, do jaal, ek loop: jod ko bada type chahiye, aur max ko filter.
- `best_item` ko `NONE` se shuru karne se "koi kharcha nahi" wala case bina extra `if` ke sahi print hota hai.
- Item ke naamon ko aapas me kabhi milana nahi padta; hum bas ek copy karte hain.

### Aam galtiyan

- 32-bit balance.
- Sabse badi `+` line, ya kisi bhi sign ki sabse badi line, ko track karna.
- `>=` likhna, jisse barabar kharchon me aakhri jeet jaata hai.
- Kuch kharch na hua ho to khaali naam print karna.
- Java me `sign == "+"`, jo text nahi, references milata hai.

### Hamare tests kin edge cases ko jaanchte hain

Bina kharchon ka ledger, `2^31` se bahut upar balance, bada negative balance, sabse bade amount par tie wale kai kharche, har kharche se badi ek bahut badi aamdani, ek akeli line, aur `3·10^4` lines.

### Interview follow-ups

- "Din bhar me sabse bade **total** kharche wala item print karo." Ab amounts har item ke hisaab se jodne honge; naamon ko keys banane ke liye map chahiye, jo aage ke stage me aata hai.
- "Din ke dauraan sabse kam balance print karo." Har line ke baad `balance` ka chalta minimum rakho.

**Reflection naye idea ko purane se jodta hai: ledger ek chalta jod aur ek max with index hai jo saath-saath chalte hain, aur S1 ka overflow niyam type tay karta hai.**
