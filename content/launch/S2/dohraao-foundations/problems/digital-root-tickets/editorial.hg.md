## Samasya

**Har ticket ek number hai jisme 10^5 tak digits hain. Uske digits baar-baar jodne hain jab tak ek digit na bache, aur wo digit print karna hai. Ticket `0` ka jawab `0` hai.**

```text
Input                      Output
3                          6
48795                      0
0                          9
999999999999999999999
```

`48795` se 33 milta hai aur phir 6. `0` pehle se ek digit hai. Aakhri ticket me 21 nines hain: unka jod 189 hai, phir 18, phir 9.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ka pehla sawaal hai "anjaan kya hai?": yahan har ticket ka ek digit.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **tickets** milte hain, har line me ek.
- Ticket ek **text ki tarah likha number** hai, **10^5 digits** tak. Ye `long long` se bahut aage hai, jo lagbhag 19 digits rakhta hai.
- Hum **digits jodte** hain, aur jab tak result me ek se zyada digit ho, us par **dohraate** hain.
- Hum bacha hua **ek digit** print karte hain. `0` ke liye wo digit `0` hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
long long textDigitSum(const string& ticket) {
    // add ch - '0' for every character
}

long long digitalRoot(long long n) {
    // one digit: return it; else digitalRoot(digit sum of n)
}

int main() {
    // read t, then each ticket as a string
    //     print digitalRoot(textDigitSum(ticket))
    return 0;
}
```

### Input ke baare me sawaal

- Kya ticket `0` ho sakta hai? **Haan**.
- Kya usme aage zero ho sakte hain? **Nahi**, sivaay `0` ke.
- Ek ticket kitna lamba ho sakta hai? **10^5 digits**. Saare tickets milakar: zyada se zyada 5·10^5.
- Kya ye `long long` me aata hai? **Nahi**. Ise **string** ki tarah padhna hoga.

### Andar ke sizes ke baare me sawaal

- Pehla digit sum kitna bada hai? Zyada se zyada `9 · 10^5 = 900000`. Ye `int` me aaram se aata hai, to pehle kadam ke baad hum normal numbers par kaam karte hain.
- Uske baad kitne kadam? Bahut kam: 900000 me 6 digits hain, to uska jod zyada se zyada 54, phir zyada se zyada 13, phir ek digit.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
48795  ->  33  ->  6
```

**Kyun ye example?** Isme jodne ke do round chahiye. Ek round kaafi nahi.

```text
0  ->  0
```

**Kyun ye example?** Sabse chhota ticket. Ek mashhoor shortcut yahan 9 jawab deta hai, jo galat hai.

```text
999999999999999999999 (21 nines)  ->  189  ->  18  ->  9
```

**Kyun ye example?** Isme 21 digits hain, `long long` ke liye bahut lamba, aur ise teen round chahiye.

Kuch observations:

- Ticket number banne ke liye bahut lamba hai, par har **character** ek digit hai, aur `ch - '0'` uski value deta hai. Ye characters chapter ka "bade number ke digits" wala idea hai.
- Pehle jod ke baad hamare paas ek **normal number** hai, aur "digits jodo, phir result par wahi dobara karo" ek **chhote case ke roop me** di gayi definition hai. Ye ek saaf base case wali **recursion** ki taraf ishaara hai: 10 se chhota number khud apna jawab hai.
- Recursion ki gehraai bahut kam hai: zyada se zyada lagbhag 4 calls.

### Brute force

Sab kuch text me rakho. Jab tak text me ek se zyada character ho, use uske digit sum ke text se badal do:

```python
while len(s) > 1:
    total = 0
    for ch in s:
        total += int(ch)
    s = str(total)
```

Ye sahi hai, aur dheema bhi nahi: pehla round har digit ek baar padhta hai, aur baad ke round bahut chhote hain. Ye bas kuch aisi strings banata hai jinki zaroorat nahi. To yahan brute force aur optimal ki time complexity ek hi hai; optimal version idea ko bas zyada saaf kehta hai.

### Optimal

Kadam 1, text par: `total = sum of (ch - '0')`. Kadam 2, numbers par: `digital_root(n)` agar `n < 10` to `n` lautata hai, warna `digital_root(digit_sum(n))`, jahan `digit_sum(n)` khud ek chhoti recursion hai: `n % 10 + digit_sum(n // 10)`.

Chalo `48795` par haath se chalate hain, text ke index 0 se shuru karke:

- Characters `4, 8, 7, 9, 5` se `total = 4 + 8 + 7 + 9 + 5 = 33` milta hai.
- `digital_root(33)`: 33, 10 se chhota nahi, to `s = digit_sum(33) = 3 + 3 = 6`, aur hum `digital_root(6)` bulate hain.
- `digital_root(6)`: 6, 10 se chhota hai. Base case: 6 lautao. Intezaar karti call wahi 6 lautati hai.
- `6` print karo.

Ek galat mod jo dekhne layak hai: "9 ka niyam" kehta hai ki digital root `1 + (n - 1) % 9` hai. Ye achha tathya hai, aur har positive number par chalta hai. Par `0` ke liye ye `1 + (-1) % 9` deta hai. Python me `(-1) % 9` `8` hai, to jawab `9` aata hai. C++ aur Java me `-1 % 9` `-1` hai, to jawab sanyog se `0` aata hai: sirf bhasha ki kismat se sahi. **Seekh: har formula ka ek daayra hota hai; us par bharosa karne se pehle sabse chhota input haath se jaancho.**

Doosra galat mod: `long long x; cin >> x;`. 21-digit ticket par padhna fail hota hai, aur uske baad ke saare tickets bhi kho jaate hain. **Seekh: pehle constraints padho; "10^5 digits tak" ka matlab string hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya ticket string ki tarah padha gaya, number ki tarah nahi? Haan.
- Kya `ch - '0'` use hua, character ka code khud nahi? Haan.
- Kya `digital_root` me `n < 10` ka base case hai, jo `0` ko bhi sambhalta hai? Haan.
- Kya har recursive call ko chhota number milta hai? Haan: digit sum do ya zyada digits wale kisi bhi number se chhota hota hai.
- Python me kya safety ke liye recursion limit badhayi gayi? Haan, halaanki yahan gehraai bahut kam hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: pehla digit sum, har recursive kadam, aur har print hua digit.

[[visual:digital-root-tickets-dry-run]]

### Time complexity kya hai?

Pehla jod har digit ek baar padhta hai: `L` lambai ke ticket ke liye `O(L)`. Recursion 10^6 se chhote number par kaam karti hai aur kuch hi kadam leti hai. To Time complexity `O(total length)` hai, zyada se zyada 5·10^5 kadam.

### Space complexity kya hai?

Ticket ke text ke liye `O(L)`, aur chhote recursion stack ke liye `O(1)`.

### Dilchasp observations

- Bada input, chhota beech ka hissa: ek pass ke baad problem chhota ho jaata hai, aur koi bhi saada tareeka chal jaata hai.
- `digit_sum` aur `digital_root` dono recursive hain, ek hi base case `n < 10` ke saath.
- 9 ka niyam achha check hai: positive ticket ke liye jawab theek tab 9 hai jab digit sum 9 ka multiple ho.

### Aam galtiyan

- Ticket ko `long long` me padhna.
- Ticket `0` ke liye 9 lautana.
- Digits sirf ek baar jodna.
- `- '0'` bhoolna, jisse jod me `'4'` ke liye 52 jaise character codes aate hain.

### Hamare tests kin edge cases ko jaanchte hain

Ticket `0`, ek digit wale tickets, sirf 9s wale tickets, 19 digits se lambe tickets, 10^5 digits ka ek ticket, kai chhote tickets, aur aise tickets jinke digit sum ko teen round chahiye.

### Interview follow-ups

- "Saabit karo ki positive `n` ke liye jawab `1 + (n - 1) % 9` hai." Ek number aur uska digit sum 9 se bhaag dene par ek hi shesh chhodte hain, kyunki 10 shesh 1 chhodta hai.
- "Bina recursion ke karo." Ek `while n >= 10` loop jo `n` ko uske digit sum se badalta hai.

**Reflection naye idea ko purane se jodta hai: bahut bada number characters ki string hai, aur jab characters ko ek chhota number bana dete hain, to is chapter ki recursion kaam poora kar deti hai.**
