## Samasya

**Line switches palatne ke baad, substation aur diye gaye point ke beech ke khule switch gino.**

```text
Input       Output
6 8         0
1 2 2 1 5   2
2 3         1
1 3         0
1 2         1
2 3
2 4
2 6
1 5
2 6
```

Khula switch kisi point ke liye tabhi ginta hai jab point us line ke neeche ho.

## Samasya samjho

- Flip me `v` us line ka naam hai jo `v` aur uske parent ke beech hai.
- Usi line ka doosra flip use phir band kar deta hai.
- Jawab sirf ek raaste ki lines ginta hai, poore tree ki nahi.

> **Note:** Tree 10^5 points ki ek seedhi line ho sakta hai, to har sawaal par upar chalna slow hai.

## Hal tak pahuncho

### Example 1: do bazuon wala fork

Points 2 aur 3, point 1 se latke hain, aur point 4, point 3 se. Subtree order me positions 1, 2, 3, 4 hain. 3 ke upar wali line kholne par positions 3 aur 4 me ek judta hai. To point 4 par 1 aur point 2 par 0 padha jaata hai. Dobara palatne par wo ek hat jaata hai.

**Kyun ye example?** Isse dikhta hai ki ek flip kai jawab ek saath badalta hai, par wo sab paas-paas baithe hain.

### Brute force

v se point 1 tak chalo aur gino. Raaste me 10^5 lines ho sakti hain, to 10^5 sawaalon par 10^10 tak steps.

### Optimal

Sawaal ulta karo: v ke upar wala switch kin points ko chhoota hai? Theek v ke subtree ko. Parent ka number chhota hai, to n se 2 tak ulta chalkar subtree sizes nikaalo. Phir 2 se n tak har child ko uske parent ke block me agla khaali block do. Ab har subtree positions start se start+size-1 hai. Flip us block me +1 ya -1 jodta hai, differences par do point updates se. Sawaal v ke start tak ka prefix sum hai. Sign jaanne ke liye har switch ki haalat yaad rakho.

## Code likho

Input padho, `openSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:open-switches-to-substation-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sign v par padhe count se tay karna. Us count me upar ke switch bhi hote hain.

**Poochho ki ek badlaav kis par asar karta hai; agar subtree par, to tree ko aise number do ki wo range ban jaye.**
