## Samasya

**Lagataar har m trains ki x sabse chhoti deriyan jodo.**

```text
Input         Output
6 4 2         7 5 3
9 7 2 5 3 1
```

Pehla hissa 9, 7, 2, 5 hai, jiski do sabse chhoti 2 aur 5 hain, to 7. Agla 7, 2, 5, 3 hai, jisse 5 milta hai. Aakhri 2, 5, 3, 1 hai, jisse 3.

## Samasya samjho

- Hissa matlab paas paas ki `m` trains; aise `n - m + 1` hisse hain.
- Barabar deriyan alag trains hain.
- Score karib 50000000000000 tak ja sakta hai, to 64 bits chahiye.

> **Note:** Do hisson ke beech sirf ek train nikalti hai aur ek judti hai. Isliye chune hue group ko theek karo, dobara mat banao.

## Hal tak pahuncho

### Example 1: girti aur badhti list

m = 3, x = 2 aur deriyan 6, 1, 4, 8 lo. Pehla hissa 1 aur 4 chunta hai, jod 5, aur 6 intezaar karta hai. Phir 6 nikalta hai aur 8 judta hai. Wo chuna hua nahi tha, to group 1 aur 4 hi rehta hai aur score phir 5 hai.

**Kyun ye example?** Nikalne wali train chune group ke bahar thi, to jod badalna nahi chahiye.

### Brute force

Har hissa sort karo aur pehli x jodo. m karib 25000 aur karib 25000 hisson par ye hundreds of millions steps hain, upar se log bhi.

### Optimal

x sabse chhoti ek max-heap me unke jod ke saath rakho aur baaki min-heap me. Har train ke liye yaad rakho ki wo chuni hui hai ya nahi. Train nikle aur chuni hui ho to count aur jod theek karo. Nayi train sahi side par daalo, phir tops idhar udhar karo jab tak theek x chuni na hon. Nikli hui train tabhi fenki jaati hai jab wo top par dikhe.

## Code likho

Input padho, `smallestSums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-window-smallest-delays-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: heap ke size ko chuni hui trains ki ginti maan lena, jabki andar dead entries bhi hain. Doosri: nikalne wali train ki side uski value se andaza lagana, jo barabar deriyon par fail hota hai.

**Heap beech se delete nahi kar sakta, to zinda walon ki ginti khud rakho aur sirf top saaf karo.**
