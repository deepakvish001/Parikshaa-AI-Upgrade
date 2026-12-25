## Samasya

**Sabse zyada kamre chuno jisme koi chuna hua kamra doosre chune hue tak na pahunche, aur unhe print karo.**

```text
Input   Output
5 4     4
1 2     2 3 4 5
1 3
1 4
1 5
```

Kamra 1 sab tak pahunchta hai, to use chunne par sirf ek camera. Kamre 2 se 5 ek doosre tak nahi pahunchte, to chaar cameras.

## Samasya samjho

- Walk me kai darwaze ho sakte hain.
- Ek hi loop ke kamron me kul ek hi camera lag sakta hai.
- Sirf size tay hai; print hue kamre alag ho sakte hain.

> **Note:** Sirf seedhe darwaze check karne se do aise kamre chal jaate hain jo lambi walk se jude hain.

## Hal tak pahuncho

### Example 1: ek me do arrows

Kamre 1 aur 2 dono se kamre 3 tak darwaza hai. 1 aur 2 chuno to do cameras; 3 chuno to ek. Do chains, 1 se 3 aur akela 2, sab cover karti hain.

**Kyun ye example?** Isse dikhta hai ki sabse kam covering chains sabse bade jawab ke barabar hain.

### Brute force

500 kamron ka har subset try karna namumkin hai.

### Optimal

Pehle har kamre se ek search karke nikaalo wo kahan pahunchta hai, aur ek doosre tak pahunchne wale har group ka ek kamra rakho. Ab reachability ek partial order hai. Dilworth se sabse bada antichain sabse kam chains ke barabar hai, yaani points minus `a reaches b` pairs ki maximum matching. Set nikaalne ke liye unmatched left copies se König ki alternating search chalao. Kamra tab chuno jab uski left copy mile aur right copy na mile: wo dono taraf minimum vertex cover se bahar hai.

## Code likho

Input padho, `cameraRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cameras-that-cannot-reach-each-run]]

Time complexity O(n · (n + m) + n³) hai aur extra space O(n²) hai.

Aam galti: sirf seedhe darwazon par matching karna; isse antichain nahi milta.

**Pehle order ko poora karo, phir König set de deta hai.**
