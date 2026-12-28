## Samasya

**Har chhupe shabd ko uske padosiyon ke average se pehchano, aur batch ka loss aur dono tables ke slopes return karo.**

```text
Input     Output
1         1.098612
3 2 1 2   0.500000 -0.500000
1 0       0.500000 -0.500000
0 1       0.000000 0.000000
0 0       0.166667 0.166667
2 -2      0.166667 0.166667
1 -1      -0.333333 -0.333333
0 0
0 1
1 1
2
```

Saare scores 0 hain, isliye andaza teen shabdon mein barabar hai aur loss log 3 = 1.098612 hai.

## Samasya samjho

- `A` mein shabd padosi ki tarah hain, `B` mein jawab ki tarah. `A` mein sirf padosi hilte hain, par `B` mein har shabd.
- Bina padosi wale message ka average nahi hota, isliye wo chhod diya jaata hai aur gina nahi jaata.
- Jahan `mask` 0 hai wo jagah shabd 0 ko nahi chhooni chahiye.

> **Note:** Ek example ke saare scores ke slopes ka sum 0 hai: sahi shabd jo paata hai, baaki wahi khote hain.

## Hal tak pahuncho

### Example 1: ek padosi teen baar, doosra ek baar

Shabd 5 ka number 3 hai aur wo teen jagah hai, shabd 6 ka -1 hai aur wo ek jagah. Average (9 - 1) / 4 = 2 hai. Maano average ka slope 0.8 hai. Har jagah ko 0.8 / 4 = 0.2 milta hai. To shabd 5 ko kul 0.6 aur shabd 6 ko 0.2 milta hai.

**Kyun ye example?** Isme dohraye shabd ke hisse judte dikhte hain, aur yahi step zyadatar programs kho dete hain.

### Brute force

Examples, shabd aur numbers par loop. 8000 examples, 300 shabd aur 20 numbers par sirf scores ke 48 million steps hain.

### Optimal

Har jagah ko hissa mask / count do, aur ek weighted sum se saare averages lo. Ek matrix product saare scores deta hai. exp se pehle har row ka sabse bada score ghatao. Scores ka slope chance minus sach hai, bhaag ginti wale examples. `B` ke liye use averages se guna karo, aur har average ke slope ke liye `B` se. Phir hisse jagah dar jagah `A` mein jodo.

## Code likho

Input padho, `middle_word_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n V d) hai aur extra space O(n (V + L d)) hai.

Aam galti: Saade index se jodna. Shabd kai jagah ho to sirf ek hissa bachta hai.

**Jis raaste aaye usi se wapas jao, aur jahan shabd do baar laga wahan jodo.**
