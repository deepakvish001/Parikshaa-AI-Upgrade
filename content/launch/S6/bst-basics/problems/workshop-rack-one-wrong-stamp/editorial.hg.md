## Samasya

**Wo hooks gino jinme se sirf ek par naya thappa lagane se rack sahi ho jaaye.**

```text
Input    Output
5        2 1
20 2 3
10 0 4
40 0 5
30 0 0
50 0 0
```

List 10 30 20 40 50 hai. 30 aur 20 dono akeli kharab jodi ko chhute hain aur dono ke paas jagah hai, to do suspects.

## Samasya samjho

- Sirf ek number badal sakta hai, shape nahi.
- Naya number 1 se 10^9 tak ka poora number hai.
- Sahi rack aur na sudharne wale rack ke apne output hain.

> **Note:** Rack tabhi sahi hai jab left se right list strictly badhti ho.

## Hal tak pahuncho

### Example 1: sirf jodi chhuna kaafi nahi

List 1, 7, 2, 3. Kharab jodi 7, 2. Hook 7, 1 aur 2 ke beech hai: jagah nahi. Hook 2, 7 aur 3 ke beech: jagah nahi. To output -1 -1.

**Kyun ye example?** Jagah ke bina kharab jodi chhuna bekaar hai.

### Brute force

Har hook par bahut numbers lagao aur har baar poora rack jaancho. Ye n ke cube se badhta hai.

### Optimal

Inorder list banao, aage 0 aur peeche 10^9 + 1. Na badhne wali jodiyan gino. Position suspect hai jab uske bagal ki kharab jodiyan hi saari hain aur padosiyon me kam se kam 2 ka fark hai.

## Code likho

Input padho, `suspects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workshop-rack-one-wrong-stamp-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jagah ka check chhodna, ya barabar numbers ko maan lena.

**Ek badlaav sirf wahi jodiyan theek karta hai jinhe wo chhuta hai.**
