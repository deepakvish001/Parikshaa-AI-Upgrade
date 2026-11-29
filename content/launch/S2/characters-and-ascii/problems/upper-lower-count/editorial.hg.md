## Samasya

**Hume text ki ek line milti hai. Hume uske capital letters, chhote letters, digits aur baaki characters (spaces baaki me gine jaate hain) ginne hain, aur chaaron ginti print karni hai. Hum `groupOf(c)` aur `countGroups(s)` likhte hain.**

```text
Input              Output
Gate No. 7B        3 4 1 3
```

Capitals `G`, `N`, `B`; chhote letters `a`, `t`, `e`, `o`; ek digit `7`; aur teen baaki: do spaces aur ek dot.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya space 'baaki' character hai?" seedha lagta hai, par yahi tay karta hai ki input kaise padhoge.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek line** milti hai, aur usme **spaces hain**. To hume **poori line padhni hai**.
- Har character **chaar me se theek ek group** me aata hai: capital, chhota, digit, baaki.
- "Baaki" matlab **jo bacha wo sab**: spaces, dots, brackets, `_`, `@` waghera.
- Hum ek tay kram me **chaar numbers** print karte hain. Inka jod hamesha line ki lambai hota hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int groupOf(char c) {
    // 0 capital, 1 small, 2 digit, 3 other
}

vector<int> countGroups(const string& s) {
    vector<int> cnt(4, 0);
    // one box per group
    return cnt;
}
```

Checks abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek character, ya line), bahar kya aata hai (group number, ya chaar ginti), aur `cnt` 4 boxes ka ek **count array** hai, har group ka ek box.

### Line ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 character.
- Kitni lambi ho sakti hai? **10^5 characters tak.**
- Kya ek ke baad ek kai spaces ho sakte hain? **Haan**. Har ek gina jaata hai.
- Kya ye space se shuru ya khatam hoti hai? **Nahi**. To jo tools sire trim karte hain, wo hume nuksaan nahi karte.

### Characters ke baare me sawaal

- Kaunse characters aa sakte hain? **Printable ASCII**, codes 32 (space) se 126 (`~`) tak.
- Kya `_` letter hai? **Nahi**. Wo baaki hai.
- Kya digit letter hai? **Nahi**. Digits ka apna group hai.

> **Note:** "Chaaron ginti ka jod lambai ke barabar hai" ek muft jaanch hai. Agar numbers ka jod nahi milta, to koi character har test se nikal gaya, ya do baar gina gaya.

### Output ke baare me sawaal

- Chaar numbers, ek line, single spaces. Har ek zyada se zyada 10^5 hai, to `int` kaafi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Hello World  ->  2 8 0 1
```

**Kyun ye example?** Ye space wala sabse aasan example hai. Jo hal sirf ek word padhta hai, wo `1 4 0 0` print karta hai.

```text
[Room_204] Hi^  ->  2 4 3 5
```

**Kyun ye example?** Isme signs `[`, `]`, `_` aur `^` hain. Inke codes `Z` (90) aur `a` (97) ke beech hain. Laaparwaah letter check inhe letters gin leta hai.

```text
Gate No. 7B  ->  3 4 1 3
```

**Kyun ye example?** Har group aata hai, do spaces hain, aur ye chhota hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Har group **codes ka ek block hai jisme koi gap nahi**: `'A'` se `'Z'`, `'a'` se `'z'`, `'0'` se `'9'`. Ek block ke liye theek do tulna chahiye.
- "Baaki" ko apna alag test nahi chahiye. Agar character teeno blocks me se kisi me nahi, to wo baaki hai.
- Groups ke number 0 se 3 hain, to group number count array ka **box index** ban sakta hai.

### Brute force

Sabse seedha idea: har capital, har chhota letter aur har digit text ki tarah likh do, aur har character ko unme dhoondho.

```python
upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
lower = "abcdefghijklmnopqrstuvwxyz"
digits = "0123456789"
u = sum(1 for c in s if c in upper)
l = sum(1 for c in s if c in lower)
d = sum(1 for c in s if c in digits)
```

Baaki `len(s) - u - l - d` hain. Ye sahi hai. Par har dhoondh 26 tak characters ki list par chalti hai, aur lists likhne me lambi hain. Kyunki har block me gap nahi, do tulna wahi kaam kar deti hain.

### Optimal

1. `groupOf(c)`: agar `c >= 'A' && c <= 'Z'`, to `0` lautao. Warna agar `c >= 'a' && c <= 'z'`, to `1`. Warna agar `c >= '0' && c <= '9'`, to `2`. Nahi to `3` lautao.
2. `countGroups(s)`: `cnt = {0, 0, 0, 0}` se shuru karo, aur har character ke liye `cnt[groupOf(c)]++` karo.

Ye count arrays wala "value hi index hai" idea hai: group number seedha box me jaata hai.

Chalo `Gate No. 7B` par haath se chalate hain, index 0 se shuru karke:

- `G`: group `0`, `cnt = [1, 0, 0, 0]`.
- `a`, `t`, `e`: teen baar group `1`, `cnt = [1, 3, 0, 0]`.
- space: koi block nahi milta, group `3`, `cnt = [1, 3, 0, 1]`.
- `N`: group `0`, `cnt = [2, 3, 0, 1]`.
- `o`: group `1`, `cnt = [2, 4, 0, 1]`.
- `.` aur space: do baar group `3`, `cnt = [2, 4, 0, 3]`.
- `7`: group `2`, `cnt = [2, 4, 1, 3]`.
- `B`: group `0`, `cnt = [3, 4, 1, 3]`.

Jawab `3 4 1 3` hai, aur `3 + 4 + 1 + 3 = 11`, jo line ki lambai hai.

Ek galat raasta jo dekhna chahiye: "kya ye letter hai?" ko ek range `c >= 'A' && c <= 'z'` se jaanchna, aur phir `c >= 'a'` se baantna, lalchaata hai. `[Room_204] Hi^` par ye `[`, `_`, `]` aur `^` ko capitals gin leta hai aur `6 4 3 1` print karta hai. **Seekh: capital block aur chhota block alag hain, beech ke gap me chhe signs hain, isliye har block ko alag jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har block dono sire use karta hai, jaise `c >= 'a' && c <= 'z'`? Haan.
- Kya space group `3` tak pahunchta hai? Haan, wo kisi block se nahi milta.
- Kya hum poori line `getline` ya `readLine` se padhte hain? Haan.
- Kya chaaron ginti ka jod lambai hai? Haan, har character theek ek box me jaata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har character, uska group, aur kaunsa box badhta hai.

[[visual:four-groups-dry-run]]

### Time complexity kya hai?

`groupOf` zyada se zyada chhe tulna karta hai, aur hum use har character par ek baar bulate hain, to `n` characters ki line ke liye time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: 4 boxes ka count array, line kitni bhi lambi ho.

### Dilchasp observations

- Count array ke boxes letters hi hon, zaroori nahi. Koi bhi chhota group number index ban sakta hai.
- `if ... else if` ki chain me blocks jaanchne se har character theek ek group me girta hai.
- Gintiyon ka jod apne aap me ek self-test hai.

### Aam galtiyan

- Letters ke liye ek range `'A'..'z'`, jo `[ \ ] ^ _` aur `` ` `` ko andar aane deti hai.
- `cin >> s` ya `next()` se padhna, jo pehle space par ruk jaata hai.
- "Baaki" ginte waqt spaces chhod dena.
- Codes 65, 90, 97 aur 122 haath se likhna aur ek galat kar dena. `'A'` aur `'z'` khud batate hain ki unka matlab kya hai.

### Edge cases jo hamare tests jaanchte hain

Har block ka pehla aur aakhri character, `Z` aur `a` ke beech ke chhe signs, ek ke baad ek kai spaces wali lines, sirf digits ya sirf capitals wali lines, ek akela character, aur 10^5 characters ki lines.

### Interview follow-ups

- "Kya ye password mazboot hai?" Jaancho ki chaaron ginti me se har ek kam se kam 1 hai, aur lambai kam se kam 8 hai.
- "Har character alag-alag gino." 128 boxes lo aur code ko hi index banao: `cnt[(int)c]++`.

**Reflection naye idea ko purane se jodta hai: characters ko groups me baantna ek count array hai jiska index group number hai, wahi auzaar jo tumne marks aur umar ke liye use kiya tha.**
