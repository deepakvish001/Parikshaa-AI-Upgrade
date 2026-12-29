## Samasya

**Alag alag tarah se khatam hone wali cheezein ek hi library se udhaar do.**

```text
Input               Output
10                  yes
library 2           yes
paper gita 1        ok
ebook atlas 1 5     ok
lend asha gita 1    none
lend asha atlas 2   gita:15 atlas:9
lend ben atlas 3    0
loans asha 4        ok
back asha atlas 5   6
lend ben atlas 5
back asha gita 18
```

Atlas ki ek hi seat Asha ke paas hai, isliye Ben day 5 tak rukta hai. Paper book teen din late aati hai aur fine 6 hai.

## Samasya samjho

- Purani library 14 din, 2 rupaye aur copies ki ginti jaanti hai. Teeno paper ki baatein hain.
- E-book khatam hone par library ko koi nahi batata. Ye tabhi dikhta hai jab koi ek din ke saath poochta hai.
- Limit aur late readers members ke niyam hain. Wo library mein hi rehte hain.

> **Note:** E-book ka loan kabhi late nahi ho sakta: due day nikalte hi wo open nahi rehta.

## Hal tak pahuncho

### Example 1: ek reader jiski limit ek hai

Dev day 10 ko e-book leta hai, due day 17. Day 17 ko use `limit` milta hai. Day 18 ko loan kehta hai ki wo open nahi, list khaali hai, aur wo paper book le sakta hai.

**Kyun ye example?** Do dinon ke beech kuch hua nahi, sirf sawaal badla.

### Brute force

`lend`, `giveBack` aur `loans` mein e-books ka `if` daalo. Har nayi kism teen jagah yaad rakhni padti hai, aur program ka game to jud hi nahi sakta.

### Optimal

`Item` ek `Loan` banata hai, aur loan jaanta hai ki wo kab open hai aur wapas karne par kitna lagta hai. Item apne open loans khud ginta hai. `Library` member, title aur loan rakhti hai, jo aaj open nahi use hatati hai, phir apne niyam kram se lagati hai. Item se sabse aakhir mein poochte hain, kyunki uski haan kuch kharch karti hai.

```text
  Library --------------> «interface» Item --makes--> «interface» Loan
  addItem, lend    0..*   title                       due
  giveBack, loans         lend(day)                   isOpen(day)
     |                      ^   ^   ^                 giveBack(day)
     | open loans 0..*      |   |   |                   ^   ^   ^
     +----------------------|---|---|-------> Loan      |   |   |
                            |   |   |                   |   |   |
                    PaperBook Ebook BoardGame   PaperLoan   |   |
                                                     EbookLoan  |
                                                          GameLoan
  BoardGame and GameLoan belong to the program
```

## Code likho

Ek `Library` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) for a call, with l open loans hai aur extra space O(l) hai.

Aam galti: `Ebook` ko aisa return dena jo kuch na kare, aur purani ginti waisi hi chhod dena. Tab loan khatam hone ke baad bhi seat aur reader ki limit bhari rehti hai.

**Niyam wahan rakho jahan wo cheez rehti hai jiske baare mein wo hai.**
