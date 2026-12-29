## Samasya

**Player ko body ke upar abilities pehenne do aur unme se koi bhi nikaalne do.**

```text
Input           Output
8               yes
strong fire 5   yes
rage ice        30
gain a fire     5
gain a ice      yes
power a         15
shield a
lose a ice
power a
```

Fire body ke upar hai aur ice fire ke upar, isliye paanch judne ke baad power double hoti hai. Ice jaane par fire body ke upar bachti hai.

## Samasya samjho

- Ability ek fighter hai jo fighter ke upar lipta hai, isliye sab kisi bhi kram mein ek ke upar ek aa sakti hain.
- Free ka matlab andar kuch nahi. Dono players ye ability par hi dekh sakte hain.
- Body se har baar phir poochha jaata hai; training turant dikhti hai.

> **Note:** Decorator pattern ye nahi batata ki wrapper nikaalte kaise hain. Uske liye koi chahiye jo chain jaanta ho: yahan player.

## Hal tak pahuncho

### Example 1: teen abilities aur beech se ek ka jaana

Body 10 ki hai. Strong 2, phir rage, phir strong 1 se 12, 24, 25 banta hai. Rage jaane par strong 1 ab strong 2 ko lapetti hai: 12, phir 13.

**Kyun ye example?** Jaane ke baad ka number 25 minus kuch nahi hai; use nayi chain se aana hai.

### Brute force

Do chalte numbers rakho, gain par jodo aur loss par ghatao. Double, round hui aadhi ya cap ke baad ghatane ke liye koi sahi number hota hi nahi.

### Optimal

Player pehni hui abilities ko kram mein rakhta hai. Gain sabse bahar wale fighter ko lapetta hai. Loss ability dhoondhta hai, upar wali ko wo lapetne deta hai jo iske andar tha, aur ise free karta hai. Power aur shield bas sabse bahar wale se sawaal hain.

```text
       «interface»
         Fighter <------------------+
     power(), shield()              |
      ^           ^                 | inside (0..1)
      |           |                 |
    Body       Ability  ------------+
 (program's)   wrap(), inside()
                ^      ^      ^
             Strong   Rage   Cap (the program's)

  Player ---> body and worn abilities, innermost first
  gain(), lose(), power(), shield()
```

## Code likho

Ek `Player` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a question or a loss, k abilities hai aur extra space O(k) hai.

Aam galti: Nikli hui ability ko hi bhool jaana. Agar wo ab bhi apne purane fighter ko lapete hai to hamesha pehni hui dikhti hai, aur koi use phir nahi pehen sakta.

**Asar ko ulta mat karo, link nikaalo.**
