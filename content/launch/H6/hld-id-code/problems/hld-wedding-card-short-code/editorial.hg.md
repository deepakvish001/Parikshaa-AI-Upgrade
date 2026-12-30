## Samasya

**Number ko un 57 characters se likho jinme koi gadbad na kare, aur aise code ko sakhti se wapas padho.**

```text
Input       Output
9           222
3           232
code 0      2KZ
code 57     1000
code 1000   2425
read 2KZ    bad
read 2kZ    bad
read 2KO    bad
read KZ
read 22KZ
```

`K` ki keemat 17 aur `Z` ki 31 hai, isliye `2KZ` 1000 hai. `22KZ` ka jod bhi 1000 hai, par wo kisi card par nahi chhapa, isliye mana hai.

## Samasya samjho

- Sirf chaar characters se 57 * 57 * 57 * 57 = 10,556,001 codes bante hain, card se type karne layak chhote.
- Paanch characters chhodne se length lagbhag nahi badhti aur bahut se galat card bach jaate hain.
- Padhne aur likhne wale dono ko har number ka ek hi code maanna hai.

> **Note:** Is alphabet ka zero `2` hai. Aage ka `2` jod me kuch nahi badalta, isiliye length alag se jaanchni padti hai.

## Hal tak pahuncho

### Example 1: haath se ek code

`width` 2 aur number 500 lo. 500 ko 57 se bhaag do to 8 aata hai aur 44 bachta hai. 8 `A` hai, 44 `n` hai, isliye code `An` hai. Wapas: 8 * 57 + 44 = 500.

**Kyun ye example?** Remainder 44 pehle nikalta hai par uski jagah ant me hai. Characters ko ulta karna bhoole to `nA` chhapega.

### Brute force

57 ki powers nikaalo aur upar se har jagah bharo; padhne ke liye jod ko phir likho aur milao. Sahi hai, par kaam dobara hota hai.

### Optimal

Likhne ke liye 57 se bhaag dekar remainders jama karo, unhe ulta karo aur aage `2` bharo. Padhne ke liye pehle galat length, aage ka bekaar `2` aur har ajnabi character mana karo. Phir left se right jao: ab tak ka jod guna 57, plus agle character ki keemat.

## Code likho

Ek `CardCodes` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the code) hai aur extra space O(length of the code) hai.

Aam galti: Padhte samay narmi karna. Chhote ya ajeeb text ko sudhaar diya jaaye, to galat type karne wale mehmaan ko saaf message ki jagah kisi aur parivaar ka card dikhta hai.

**Padhte samay sakht raho: ek number, ek code.**
