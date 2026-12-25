## Samasya

**Rallies ko kram me khelo, koi jeete to ruk jao, aur score print karo.**

```text
Input       Output
4           4 2
AABABAABB
```

Yahan `k` 4 hai. A, A, B, A, B, A ke baad score 4 aur 2 hai. A ke kam se kam 4 points hain aur 2 ki lead hai, to game wahin khatam aur aakhri teen letters chhod diye jaate hain.

## Samasya samjho

- `k` jeetne ke liye kam se kam points hain.
- Har letter ek point hai.
- Game khatam hone ke baad ke letters score nahi badalte.

> **Note:** Dono conditions ek saath sach honi chahiye: kaafi points aur 2 ki lead.

## Hal tak pahuncho

### Example 1: kaante ki takkar

`k = 3` aur letters A, B, A, B, B, B lo. Score 1 0, 1 1, 2 1, 2 2, 2 3 aur 2 4 hota hai. 2 3 par B ke 3 points hain par lead sirf 1 ki, to khel chalta hai. 2 4 par game khatam. Jawab `2 4` hai.

**Kyun ye example?** Aage wale ke paas points lead badi hone se pehle hi kaafi ho jaate hain.

### Brute force

Word ke har shuruaati hisse ke liye letters dobara gino aur niyam test karo. Pehla hissa jo pass ho wahi score deta hai. Sahi hai, par wahi letters baar-baar ginta hai.

### Optimal

Do counter rakho. Har letter par sahi counter me ek jodo. Uske turant baad dekho ki bada score kam se kam `k` hai aur antar kam se kam 2 hai. Haan ho to loop se `break` karo. Loop ke baad dono counter print karo.

## Code likho

Input padho, `finalScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:table-tennis-game-ends-early-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: 2 ki lead bhool jaana, ya game khatam hone ke baad ke saare letters bhi gin lena.

**Har step ke baad check karo aur turant ruk jao.**
