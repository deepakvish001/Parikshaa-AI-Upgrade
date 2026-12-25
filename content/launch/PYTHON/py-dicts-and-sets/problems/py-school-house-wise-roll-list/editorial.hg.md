## Samasya

**(name, house) pairs ki list se har house ke naamon ki list kaise banayein?**

```text
Input      Output
3          jal 2 asha om
asha jal   vayu 1 uma
om jal
uma vayu
```

Pehli entry `jal` ki list banati hai, doosri usme jodti hai, aur teesri `vayu` ki list banati hai.

## Samasya samjho

- Ek house ki entries ka paas paas hona zaroori nahi.
- Repeat ka matlab same naam aur same house.

> **Note:** houses ka order pehli baar dikhne ka order hai, alphabet ka nahi.

## Hal tak pahuncho

### Example 1: wapas aane wala house

`ram jal` padho: `jal: [ram]` banao. `lata agni` padho: `agni: [lata]` banao. `sita jal` padho: `jal` ki list pehle se hai, to wo `[ram, sita]` ban jaati hai. `ram jal` phir padho: ye pair dekha hua hai, to kuch nahi badalta.

**Kyun ye example?** isme dono jaal hain, lautne wala house aur dobara likhi entry.

### Brute force

Pehle houses jama karo, phir har house ke liye saari entries ek baar dekho. Seedha aur sahi hai, par bahut houses hon to wahi entries baar baar padhni padti hain.

### Optimal

Entries par ek baar chalo. `groups.setdefault(house, [])` house ki list deta hai, house naya ho to bana kar, isliye houses sahi order mein dictionary mein aate hain. Dekhe hue pairs ka set jaldi batata hai ki naam repeat hai ya nahi. Input list sirf padhi jaati hai.

## Code likho

Input padho, `group_by_house` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k) hai aur extra space O(n) hai.

Aam galti: pichhli entry se house badalte hi nayi list banana, jisse pehle ke naam kho jaate hain.

**Grouping matlab lists wali ek dictionary aur ek pass.**
