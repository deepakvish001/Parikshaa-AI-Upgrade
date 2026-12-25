## Samasya

**Circles ki outlines par hi rehne wala sabse chhota raasta nikaalo.**

```text
Input    Output
3        24.980915448
0 0 5
8 0 5
16 0 5
```

Grooves 1 aur 2 (4, 3) aur (4, −3) par milti hain. Grooves 2 aur 3 (12, 3) aur (12, −3) par. Upar wale raaste ki lambai lagbhag 24.98 hai.

## Samasya samjho

- Groove sirf outline hai, circle ke andar ka hissa nahi.
- Chhooti hui grooves ek point par milti hain, aur cheenti wahan badal sakti hai.
- Ek groove jo doosri ke andar hai par chhooti nahi, usse judi nahi hai.

> **Note:** Cheenti groove par dono taraf chal sakti hai.

## Hal tak pahuncho

### Example 1: do kaatne wali grooves

(0, 0) aur (6, 0) par radius 5 wali grooves lo. Wo (3, 4) aur (3, −4) par milti hain. (5, 0) se cheenti lagbhag 4.64 chalkar (3, 4) pahunchti hai. Phir groove 2 par (6, 0) ke door wale side se (11, 0) tak jaati hai.

**Kyun ye example?** Isse dikhta hai ki raasta circle sirf milne wale points par badalta hai.

### Brute force

Ek circle ke har do points ko chhote arc se jodo aur saare edges baar-baar relax karo. 200 grooves par ye lakhon edges ho jaate hain.

### Optimal

Do milne wale points ke beech cheenti ke paas koi choice nahi, to milne wale points ko nodes banao. Do circles tab milte hain jab `(r − s)² ≤ d² ≤ (r + s)²`, sirf integers wala test. Dono points centres ki line par doori aur ek height `√(4d²r² − (d² + r² − s²)²)` se milte hain, jo chhoone par exactly 0 hai. Har point ka angle dono circles par nikaalo. Har circle par angle se sort karke sirf padosiyon ko jodo, aakhri ko pehle se bhi. Nodes 40000 se kam hain aur har ek ke zyada se zyada 4 edges. Dijkstra chalao.

## Code likho

Input padho, `shortestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-on-carved-circle-grooves-run]]

Time complexity O(n^2 log n) hai aur extra space O(n^2) hai.

Aam galti: chhoone wale circles bhoolna, nested circles jodna, ya sirf ek taraf chalna.

**Curves par chalna ho to har curve ko milne wale points par kaato, graph mil jaayega.**
