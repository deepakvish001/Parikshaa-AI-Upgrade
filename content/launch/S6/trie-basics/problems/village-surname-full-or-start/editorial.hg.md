## Samasya

**Har ask par batao ki letters surname hain, sirf shuruaat hain, ya kuch bhi nahi.**

```text
Input        Output
6            FULL
add sharma   START
ask sharma   FULL
ask shar     NONE
add shar
ask shar
ask sen
```

`sharma` add hua tha, to wo FULL hai, aur `shar` uski sirf START hai. `add shar` ke baad wahi letters FULL hain.

## Samasya samjho

- Ask ke beech register badalta rehta hai, to har ask ka jawab usi waqt ka do.
- Ask se register kabhi nahi badalta.
- FULL aur START dono sach hon to FULL jeetta hai.

> **Note:** Trie ka har node kisi na kisi add hue surname ki shuruaat hai, kyunki node sirf `add` banata hai.

## Hal tak pahuncho

### Example 1: ek surname jo lambe surname ke andar chhupa hai

`anand` add karo. Letters `an` START hain, aur `anand` FULL. Ab `an` add karo. `an` FULL ho jaata hai, jabki `ana` abhi bhi START hai. `nan` NONE hai, kyunki koi surname us se shuru nahi hota.

**Kyun ye example?** Ek hi node ka jawab badal jaata hai jab us par end mark aata hai.

### Brute force

List rakho aur har ask par usme dhundho. Lagbhag 20000 add aur 20000 ask par 40 crore comparisons hote hain.

### Optimal

Trie lo. `add` me letters par chalo, na hone wale node banao, aur aakhri node par end mark lagao. `ask` me bina node banaye chalo. Koi letter na mile to NONE. Aakhri node par mark ho to FULL, warna START. Har line ka kharcha bas uski apni length hai.

## Code likho

Input padho, `answerRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-surname-full-or-start-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: sirf raasta milne par FULL kehna. End mark hi word ko word ki shuruaat se alag karta hai.

**Trie ko word kahan rukta hai ye jaanne ke liye end mark chahiye.**
