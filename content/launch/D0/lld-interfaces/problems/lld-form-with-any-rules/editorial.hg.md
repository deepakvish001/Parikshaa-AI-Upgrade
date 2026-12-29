## Samasya

**Form ko validators ki koi bhi list chalane do aur har problem rules ke kram mein batao.**

```text
Input                    Output
8                        phone:not-digits
min phone 4              -
digits phone
oneof house 2 red blue
set phone 12a45
set house red
check
set phone 98765
check
```

Pehle check mein ek problem milti hai, phone number ke andar ek letter. Doosre mein phone sahi hai, isliye teeno rules khaali text dete hain.

## Samasya samjho

- Validator bas ek shabd bolta hai ya kuch nahi. Field ka naam form jodta hai.
- Validator apna field nahi jaanta, isliye wahi object do fields ke kaam aa sakta hai.
- `Fresh` yaad rakhta hai ki usne kya suna. Isse dikhta hai ki har rule se poochha gaya, aur sirf ek baar.

> **Note:** `addRule` wo jagah hai jahan hisse jude. Uske baad rules ki class kisi ko nahi chahiye.

## Hal tak pahuncho

### Example 1: library card

Rules: `pin` mein kam se kam 4 letters, `area` east ya west mein se, `pin` mein sirf digits. Values hain pin `7b` aur area `north`. Jawab hai pin:short, area:not-listed, pin:not-digits.

**Kyun ye example?** `pin` ke rules `area` ke rule ke dono taraf hain, isliye fields ke beech ka kram dikhta hai.

### Brute force

Saare rules ki settings form mein rakho aur har kism ka ek `if` likho. Phir har naya rule `Form` ko lamba karta hai, aur program ka apna rule chal hi nahi sakta.

### Optimal

`Form` pairs ki list add hone ke kram mein rakhta hai. `check` us par ek baar chalta hai, text ya khaali text leta hai, poochta hai, aur jo shabd khaali nahi unhe rakhta hai. `OneOf` bante waqt apne words copy karta hai.

```text
           «interface»
            Validator  <----------- Form
          problem(text)    0..*     addRule(field, validator)
      ^       ^       ^      ^      check(values)
      |       |       |      |
  MinLength OnlyDigits OneOf Fresh (the program's, it remembers)
```

## Code likho

Ek `Form` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a check hai aur extra space O(r) hai.

Aam galti: Jo list haath mein di gayi wahi rakh lena. Wo kisi aur ki hai, jo use badal sakta hai, aur tab tumhara validator bina bataye apna faisla badal deta hai.

**Jis cheez par baad mein bharosa karna hai, uski copy rakho.**
