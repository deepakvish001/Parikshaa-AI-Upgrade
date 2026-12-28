## Samasya

**Raw points ko aise chances mein badlo jo kabhi na giren aur purane transfer se sabse kam squared miss rakhen.**

```text
Input            Output
1                0.100000 3
5 4              0.000000 0.500000 0.500000 1.000000
10 20 30 40 50
0 1 0 1 1
1 1 1 1 1
5 25 30 99
```

20 points par share 1 aur 30 points par 0 galat kram mein hain, isliye dono 0.5 ban jaate hain. Baaki shares pehle se kram mein hain aur wahi rehte hain.

## Samasya samjho

- Barabar points wali rows shuru se ek group hain.
- Weight 3 wali row teen rows ke barabar hai.
- Do points values ke beech ki query neeche wali ka chance leti hai.

> **Note:** Table numbers badalti hai par kram wahi rakhti hai, bas kuch padosi barabar ho jaate hain. Isliye achha kram dene wala model bina dobara training ke is tarah sudhar sakta hai.

## Hal tak pahuncho

### Example 1: ek jodna jo doosre ki wajah bane

Weight 1 ke chaar groups ke shares 0.2, 0.6, 0.5, 0.1 hain. Pehle do badhte hain. 0.5, 0.6 se neeche hai: dono 0.55 par judte hain. Phir 0.1, 0.55 se neeche hai: teeno 0.4 par judte hain. Ye 0.2 se upar hai, to ruko. Table 0.2, 0.4, 0.4, 0.4 hai.

**Kyun ye example?** Doosre jodne mein teeno shares lagte hain, isliye block ko apna weight yaad rakhna hota hai.

### Brute force

Har group ke aas paas run ka har start aur har end aazmao. Ye cubic hai, aur 40,000 groups par namumkin.

### Optimal

Galat kram wale do padosiyon ka chance sabse achhi table mein ek hi hoga; alag hote to unhe paas laane se score ghatta. Isliye fraud weight aur total weight wale blocks ka stack rakho aur jab tak upar ke do badhte nahi, jodte jao. Har group ek baar aata hai aur zyada se zyada ek baar jaata hai, isliye sorting ke baad kaam linear hai. Shares ko poore numbers guna karke milao, taaki barabar shares barabar hi dikhen. Queries ka jawab binary search deta hai.

## Code likho

Input padho, `never_falling_map` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m log n) hai aur extra space O(n + m) hai.

Aam galti: Jodne ke baad sirf ek baar peeche dekhna. Juda hua block pehle se neecha hai aur ab kisi purane block se neeche ja sakta hai.

**Jahan kram toote wahan padosi ek jawab baantte hain, aur kram banne tak peeche dekhte raho.**
