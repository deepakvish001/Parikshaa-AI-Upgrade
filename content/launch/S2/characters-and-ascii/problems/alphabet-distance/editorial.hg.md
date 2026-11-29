## Samasya

**Ek bus 26 stops par ghoomti hai jinke naam `a` se `z` hain, sirf aage, aur `z` ke baad wapas `a` par aati hai. Stop `a` se stop `b` tak har trip ke liye hume print karna hai ki wo kitne stops aage chalti hai, 0 se 25 tak ka ek number. Ye kaam hum function `forwardDistance(a, b)` ke andar karte hain.**

```text
Input      Output
3          0
a a        4
y c        25
b a
```

`a` par hi rehna 0 stops hai. `y` se bus `z`, `a`, `b`, `c` jaati hai: 4 stops. `b` se `a` tak use poora chakkar lagana padta hai: 25 stops.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "kis disha me?". `b` se `a` tak aage ki doori 25 hai, 1 nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Stops ek **gol chakkar** par hain: `z` ke baad `a` aata hai.
- Bus **sirf aage** jaati hai. Hum kabhi peeche nahi ginte.
- Hume `t` **trips** milti hain, har ek **lowercase letters** ki jodi.
- Har trip ke liye hum **0 se 25 tak ka ek number** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int forwardDistance(char a, char b) {
    // stops forward from a to b, going round after 'z'
}
```

Formula abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do characters), bahar kya aata hai (ek chhota number), aur jawab kabhi negative nahi ho sakta.

### Trips ke baare me sawaal

- Kitni trips? **10^5 tak.**
- Kya `a` aur `b` ek hi stop ho sakte hain? **Haan**. Tab jawab `0` hai.
- Kya `b` alphabet me `a` se pehle aa sakta hai? **Haan**. Tab bus ghoom kar jaati hai.

### Letters ke baare me sawaal

- Kya ye capitals ho sakte hain? **Nahi**. Sirf `a` se `z`.
- Letter ki position kya hai? **`c − 'a'`**, 0 se 25 tak.

> **Note:** Koi formula use karne se pehle use us case par aazmao jo use tod deta hai. Yahan wo hai "`b`, `a` se pehle", jahan seedha ghatana negative number deta hai.

### Output ke baare me sawaal

- `t` lines, har ek me ek number, hamesha `0` aur `25` ke beech.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
c h   ->  5
```

**Kyun ye example?** Ye sabse aasan case hai: `h`, `c` ke baad aata hai, aur jawab bas positions ka antar hai, `7 − 2 = 5`.

```text
z a   ->  1
```

**Kyun ye example?** Bus alphabet ka sira paar karti hai. Seedha ghatana `0 − 25 = −25` deta hai, aur gap ka size lena `25` deta hai. Dono galat hain.

```text
c h, x b, m m, a z, z a, k e   ->  5, 4, 0, 25, 1, 20
```

**Kyun ye example?** Isme bina ghoome aage ki trips, ghoom kar jaane wali trips, ek jagah ruki trip, aur alphabet ke dono sire, sab hain. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Agar `b`, `a` ke baad aata hai, to jawab `pb − pa` hai, jahan `pa = a − 'a'` aur `pb = b − 'a'`.
- Agar `b`, `a` se pehle aata hai, to `pb − pa` negative hai. Ek baar ghoomne se 26 stops judte hain, to jawab `pb − pa + 26` hai.
- `pb − pa` hamesha `−25` aur `25` ke beech hai. To `pb − pa + 26` hamesha `1` aur `51` ke beech hai, kabhi negative nahi.

### Brute force

Sabse seedha idea: bus me baith jao. `a` se shuru karo aur ek-ek stop aage badho, `z` ko `a` banao, aur `b` tak pahunchne tak kadam gino.

```python
stop = a
steps = 0
while stop != b:
    stop = "a" if stop == "z" else chr(ord(stop) + 1)
    steps += 1
```

Ye sahi hai, aur jawab kabhi 25 se zyada nahi hota. Par 10^5 trips ke liye ye 2.5 million kadam tak ho sakte hain, aur loop ek seedha formula chhupa leta hai. Chalo formula dhoondhte hain.

### Optimal

Hum lesson ke `% 26` wrap se dono cases ko ek line me jodte hain:

1. `pa = a − 'a'`, `pb = b − 'a'`.
2. `dist = (pb − pa + 26) % 26`.

`+ 26` number ko positive banata hai. Phir `% 26` ek poora chakkar hata deta hai jab number 26 ya usse zyada ho, jo theek tab hota hai jab `b`, `a` se pehle nahi tha.

Chalo chhe trips par haath se chalate hain, index 0 se shuru karke:

- `c h`: `pa = 2`, `pb = 7`, `(7 − 2 + 26) % 26 = 31 % 26 = 5`.
- `x b`: `pa = 23`, `pb = 1`, `(1 − 23 + 26) % 26 = 4 % 26 = 4`. Yaani `y`, `z`, `a`, `b`.
- `m m`: `(12 − 12 + 26) % 26 = 26 % 26 = 0`.
- `a z`: `(25 − 0 + 26) % 26 = 51 % 26 = 25`.
- `z a`: `(0 − 25 + 26) % 26 = 1`.
- `k e`: `(4 − 10 + 26) % 26 = 20`.

Jawab `5 4 0 25 1 20` hain, jaisa chahiye tha.

Ek galat raasta jo dekhna chahiye: kuch log `(pa − pb + 26) % 26` likhte hain, dono positions ulti karke. Ye ek jaisa dikhta hai aur `m m` par sahi jawab deta hai. Par `c h` par ye `21` deta hai: ye `c` se `h` tak **peeche** ki doori hai. Kuch aur log `abs(pb − pa)` likhte hain, jo bina disha ke gap ka size hai, aur `z a` par `25` deta hai. **Seekh: chakkar par disha maayne rakhti hai. End me se start ghatao, `pb − pa`, phir 26 jodo aur `% 26` lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum dono letters me se `'a'` ghatate hain? Haan.
- Kya ye `pb − pa` (end minus start) hai? Haan.
- Kya hum `%` se pehle 26 jodte hain, taaki number kabhi negative na ho? Haan.
- Kya jawab `0` aur `25` ke beech hai? Haan, `% 26` ki wajah se.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek trip chalte dekhte hain: do positions aur doori.

[[visual:alphabet-distance-dry-run]]

### Time complexity kya hai?

Har trip ginti ke arithmetic kadam hai, to time complexity har trip ke liye `O(1)` aur kul `O(t)` hai.

### Space complexity kya hai?

`O(1)` extra, output ke alawa.

### Dilchasp observations

- C++ aur Java me negative number par `%` negative nateeja deta hai (`−22 % 26` `−22` hai). Pehle 26 jodne se ye bach jaata hai. Python ka `%` kabhi negative nahi hota, par `+ 26` koi nuksaan nahi karta.
- `a` se `b` tak aage ki doori plus `b` se `a` tak aage ki doori hamesha 26 hoti hai, jab tak `a == b` na ho.
- Ye problem letter ko `k` se shift karne ka ulta hai: wahan hume `a` aur `k` pata the aur `b` dhoondha; yahan `a` aur `b` pata hain aur `k` dhoondhte hain.

### Aam galtiyan

- Bina wrap ke `pb − pa`, jo negative numbers print karta hai.
- Kram ulat kar `pa − pb` likhna, jo peeche ki doori deta hai.
- `abs(pb − pa)` use karna, jo disha bhool jaata hai.
- C++ ya Java me `+ 26` bhoolna, jisse `%` phir bhi negative number lautata hai.

### Edge cases jo hamare tests jaanchte hain

Ek hi stop, dono taraf ke padosi, `a z` aur `z a`, dono taraf aadha chakkar (13), har stop se `a`, 676 me se har jodi, aur 10^5 trips.

### Interview follow-ups

- "Kisi bhi disha me sabse chhoti doori print karo." `d = (pb − pa + 26) % 26` lo aur `d` aur `26 − d` me se chhota print karo.
- "Bus me 0 se 11 tak 12 stops hain." Wahi formula, 26 ki jagah 12.

**Reflection naye idea ko purane se jodta hai: chakkar par doori ek ghatana hai, uske baad wahi `+ 26` aur `% 26` wrap jo remainder ko range me rakhta hai.**
