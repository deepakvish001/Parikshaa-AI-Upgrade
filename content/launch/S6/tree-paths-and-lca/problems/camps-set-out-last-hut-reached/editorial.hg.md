## Samasya

**Aakhri check hone wali hut aur minute batao.**

```text
Input              Output
8                  1 2
1 2 3 4 5 -1 7 8
2
4 7
```

Sample 1 me camps 4 aur 7 saath shuru hote hain. Minute 1 me huts 2, 8 aur 3 milti hain. Minute 2 me huts 1 aur 5, to aakhri minute 2 hai, aur wahan chhota number jeetta hai.

## Samasya samjho

- Hut ko sirf apna sabse paas wala camp chahiye.
- Teams parent aur children dono taraf jaati hain.
- Jawab sabse paas wali doorion me sabse badi hai.

> **Note:** Zyada camps se check jaldi hi hoga, der se kabhi nahi.

## Hal tak pahuncho

### Example 1: dono siron par camps

Huts 1, 2, 3, 4, 5 ki line lo, camps 1 aur 5. Minute 1 par huts 2 aur 4 check hoti hain. Minute 2 par hut 3, kisi bhi taraf se. To jawab hut 3, minute 2 hai, jabki ek camp akela 4 minute leta.

**Kyun ye example?** Do lehrein milti hain, aur jahan milti hain wahi hut aakhri hai.

### Brute force

Har hut ke liye har camp tak ka raasta naapo aur sabse chhota rakho. Hazaron camps aur huts ho to lambi line me ye billion steps se bahut aage hai.

### Optimal

Socho ek extra start saare camps ko ek saath chhoo raha hai. Isliye queue me har camp ko minute 0 ke saath daalkar shuru karo. Aage se hut nikaalo aur har anchhue padosi ko ek minute zyada do. Hut tak pehli baar pahunchna uske sabse paas wale camp se hota hai. Phir sabse bada minute aur barabari me sabse chhota number lo. O(n).

## Code likho

Input padho, `lastHut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camps-set-out-last-hut-reached-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf pehle camp se search chalana aur baaki bhool jaana.

**Kai starts ek hi queue se nipat jaate hain jisme wo sab hon.**
