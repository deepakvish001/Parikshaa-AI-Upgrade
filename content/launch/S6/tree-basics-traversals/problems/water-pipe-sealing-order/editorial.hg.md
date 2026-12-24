## Samasya

**Joints ko aise likho ki har joint apne neeche ke sab joints ke baad aaye, left side pehle.**

```text
Input       Output
5           4 5 2 3 1
1 2 3 4 5
```

4 aur 5 ke neeche kuch nahi. Unke baad 2. Phir 3, aur aakhir me 1.

## Samasya samjho

- Har number ek joint hai, aur `-1` yaani us side pipe nahi.
- Pehla number tank ke paas wala joint hai.
- Joint ke neeche ka matlab hai uske pipes par aage, tank se door.

> **Note:** Line ka pehla joint hamesha sabse aakhir me seal hota hai.

## Hal tak pahuncho

### Example 1: ek chhoti line jisme ek split hai

`6 2 5 -1 3` lo. Joint 2 ke neeche ek joint 3 hai, to pehle 3 seal hota hai aur phir 2. Right side joint 5 hai. Aakhir me 6. Kram hai 3 2 5 6.

**Kyun ye example?** Isse dikhta hai ki sirf right pipe wala joint bhi uska wait karta hai.

### Brute force

Baar-baar aisa joint chuno jiske neeche ke sab seal hon. Har baar dhoondhne me O(n²) lagta hai, jo bekaar hai.

### Optimal

Niyam hai: left side, right side, phir joint khud. Ise postorder kehte hain. Recursive function ise seedha karta hai: left child par call, right child par call, phir value jodo. Dono calls lautne par neeche ka sab kuch list me aa chuka hota hai. Har joint ek baar judta hai.

## Code likho

Input padho, `sealOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-pipe-sealing-order-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: doosri call se pehle joint jod dena. Wo alag traversal ban jaata hai aur joint jaldi seal ho jaata hai.

**Postorder yaani dono subtrees apne node se pehle aate hain.**
