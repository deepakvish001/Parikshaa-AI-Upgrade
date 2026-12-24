## Samasya

**Wo walls ginna jinhe ek ek karke todne par kam se kam `k` tiles wala hall bane.**

```text
Input   Output
2 4 4   1
..#.
###.
```

Dono halls me 2 tiles hain. Unke beech ki wall dono ko jodti hai, to 2 + 2 + 1 = 5. Baaki walls ek hi hall ko chhooti hain aur 3 deti hain.

## Samasya samjho

- Har wall original plan par parkhi jaati hai, doosri walls todne ke baad kabhi nahi.
- Tooti hui tile khud bhi gini jaati hai.
- Jis wall ke bagal me koi hall nahi wo 1 tile ka hall deti hai.

> **Note:** Jawab walls ki ginti hai, size nahi.

## Hal tak pahuncho

### Example 1: do taraf se dikhta ek hi hall

Rows `..` aur `#.` lo, `k = 4`. Teeno floor tiles ek hall hain. Wall use upar aur right se chhooti hai, par hall wahi hai, to naya size 1 + 3 = 4. Jawab 1 hai. Hall ko do baar ginte to 7 aata.

**Kyun ye example?** Ye sabse chhota plan hai jahan chaaron sides ko aankh band karke jodna galat ho jaata hai.

### Brute force

Har wall todo aur uska hall dobara search karo. 50000 tiles wale hall ke bagal me karib 50000 walls ho to ye arbon steps hain.

### Optimal

Ek wall todne se baaki jagah ke halls nahi badalte. Isliye har hall ek baar dhoondo, uski tiles ko ek label do aur size rakho. Phir har wall par jao, chaaron sides ke labels dekho, sirf alag wale rakho, unke size aur 1 jodo, aur `k` se milaao. Labelling me ek pass lagta hai aur phir har wall ke kuch hi steps.

## Code likho

Input padho, `goodWalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:walls-that-would-open-a-big-ha-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: ek hi hall ka size do baar jodna kyunki wo wall ko do taraf se chhoota hai.

**Bhaari search ek baar karo, phir har "agar aisa ho" ka jawab labels se do.**
