## Samasya

**Players ko ek line me lagao jo har squad ko saath rakhe aur har rule maane.**

```text
Input       Output
5 2 4       1 4 2 5 3
0 2 1 2 1
1 4
4 2
2 5
5 3
```

Rules kehte hain 1, phir 4, phir 2, phir 5, phir 3. Is chain me squad 2 (players 4 aur 2) aur squad 1 (players 5 aur 3) dono saath khade hain.

## Samasya samjho

- Ek squad line me ek block hai.
- Squad 0 wala player blocks ke bahar kahin bhi khada ho sakta hai.
- Rule ek squad ke andar bhi ho sakta hai aur do squads ke beech bhi.

> **Note:** Players ke beech koi loop na ho tab bhi line na ban sake, ye ho sakta hai, kyunki blocks ek doosre ka wait kar sakte hain.

## Hal tak pahuncho

### Example 1: ek doosre ka wait karti do squads

Squad 1 me players 1 aur 3, squad 2 me 2 aur 4, aur rules `1 2` aur `4 3`. Players me koi loop nahi. Par rule `1 2` block 1 ko pehle rakhta hai aur rule `4 3` block 2 ko. To jawab -1 hai.

**Kyun ye example?** Sirf players ko sort karne wala ise maan lega aur phir squads ko saath nahi rakh payega.

### Brute force

Har order try karo aur dono sharten check karo. 30000 players ke orders kisi bhi computer ke bas se bahar hain.

### Optimal

Line pehle blocks ka order hai, aur har block ke andar players ka order. Do blocks ke beech ka rule sirf blocks ka order batata hai. Block ke andar ka rule sirf andar ka order. To bina squad wale har player ko naya block do, ek topological sort blocks par aur ek andar wale rules se players par chalao, aur har block ke players unke sorted order me likho. Koi sort kuch chhod de to -1.

## Code likho

Input padho, `orderPlayers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-net-queue-squads-toget-run]]

Time complexity O(n + m + k) hai aur extra space O(n + m + k) hai.

Aam galti: squad 0 ke saare players ko ek block me daalna, jisse unhe saath khada hona padta hai aur bina wajah -1 aa sakta hai.

**Jab groups saath rehne hon, to groups aur members ko do alag sawaal ki tarah sort karo.**
