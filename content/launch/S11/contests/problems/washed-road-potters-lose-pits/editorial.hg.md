## Samasya

**Wo sadak dhoondho jiske jaane se sabse zyada kumhaar-khadaan pairs alag hote hain.**

```text
Input       Output
5 5         25 4
5 0 0 0 0
0 0 0 2 3
1 2
2 3
3 1
3 4
4 5
```

Sadak 1, 2 aur 3 ek loop hain. Sadak 4 bastiyon 4 aur 5 ko kaat deti hai, jinme saari 5 khadaanein hain, aur saare 5 kumhaar peechhe reh jaate hain: 25 pairs.

## Samasya samjho

- Lost pair matlab sadak hatne ke baad ek kumhaar aur ek khadaan alag-alag taraf.
- Loop wali sadak se kuch nahi khota.
- Do sadkein ek hi bastiyon ko jodein to koi bhi akela raasta nahi.

> **Note:** Sirf wo sadak matter karti hai jiske hatne se ilaaka toote, aur aisi sadak hamesha search tree me hoti hai.

## Hal tak pahuncho

### Example 1: triangle aur ek poonch

Bastiyan 1, 2, 3 loop banati hain aur basti 4, basti 2 se latki hai. Kumhaar 3, 0, 0, 1 aur khadaanein 0, 2, 0, 4 hain. 1 se search pehle basti 4 khatam karti hai. Uska low link uska apna time hai, to wahan jaane wali sadak cut hai. Andar 1 kumhaar aur 4 khadaanein, bahar 3 kumhaar aur 2 khadaanein: 1·2 + 3·4 = 14.

**Kyun ye example?** Dono taraf kumhaar aur khadaanein hain, to dono direction ke pairs ginne padte hain.

### Brute force

Har sadak hatao aur phir search karo. Ye 60000 searches, har ek 110000 cheezon par, bahut slow.

### Optimal

Ek depth first search chalao aur har basti ka entry time aur low link rakho, yaani subtree se aane wali sadak use kiye bina pahunchne wala sabse pehla time. Child khatam ho to uske kumhaar aur khadaanein parent me jodo. Agar child ka low link parent ke entry time se baad ka hai, to sadak cut hai, aur lost pairs `p·(Q − q) + (P − p)·q` hain.

## Code likho

Input padho, `worstRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:washed-road-potters-lose-pits-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: aane wali sadak ki jagah parent basti ko skip karna, jisse doosri parallel sadak chhup jaati hai.

**Ek search saari cut sadkein deti hai, aur subtree sum har ek ki keemat.**
