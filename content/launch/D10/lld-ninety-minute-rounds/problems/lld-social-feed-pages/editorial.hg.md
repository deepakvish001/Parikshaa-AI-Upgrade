## Samasya

**Har member ko is waqt ki sahi posts dikhao, page dar page.**

```text
Input              Output
10                 yes
join asha          yes
join ravi          yes
follow asha ravi   1
post ravi rain     2
post asha tea      3
post ravi match    3 2 next 2
page asha 0 2      1 next 0
page asha 2 2      yes
hide asha 1        - next 0
page asha 2 2
```

Feed 3, 2, 1 hai. Do ka page 2 par khatam hota hai aur neeche ek aur hai, isliye `next` 2 hai. Post 1 hide hone ke baad 2 ke neeche kuch nahi.

## Samasya samjho

- Follows, blocks, hidden numbers aur filters ek member ki pasand hain, isliye wo `Member` mein rehte hain.
- Post ek hi baar hoti hai. Kisi ke paas copy nahi, isliye edit ya delete sabko dikhta hai.
- `before` bas ek number hai jiske neeche rehna hai. Wo aisi post ka bhi ho sakta hai jo ja chuki ho.

> **Note:** Niyam ki ek hi jagah `sees` hai; `page` aur `newer` sirf ginte aur kaatte hain.

## Hal tak pahuncho

### Example 1: class ka group

Neel Tara ko follow karta hai, jiski posts 1, 4 aur 6 hain. Wo ek ek post padhta hai: 6, phir 6 ke neeche 4. Ab Tara 4 delete karti hai aur 7 post karti hai. 4 ke neeche use 1 milta hai aur `next` 0 hai. Kuch do baar nahi aaya.

**Kyun ye example?** Wo jahan pahuncha tha wo ek number tha, isliye uske upar aur us par hue badlaav se nuksaan nahi hua.

### Brute force

Har member ko taiyaar list do aur har post usme daalo. Padhna tez hai, par follow, unfollow, block, edit, delete aur har naye filter ko kai lists theek karni padti hain, aur har naya niyam ek aur marammat jodta hai.

### Optimal

Posts ek map mein rakho aur pasand `Member` mein. Padhte waqt sabse bade number se neeche chalo aur jo `sees` jaane de wo rakho. Pehle filter karo, page baad mein kaato; `size` se ek post zyada batati hai ki agla page hai ya nahi. Nayi kism ka filter ek nayi class hai aur yahan kuch nahi badalta.

```text
   Network ----------------> Post
     |  join, follow   0..*  id, author, text
     |  post, page                 ^
     |  newer                      | looks at
     v 0..*                        |
   Member -----------------> «interface» Filter
   sees(post)          0..*  allows(post)
   follows, blocked            ^        ^
   hidden                      |        |
                            NoWord   NoAuthor (the program's)
```

## Code likho

Ek `Network` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(posts) for a page hai aur extra space O(members + posts) hai.

Aam galti: Pehle das posts kaatna aur phir hidden wali hatana. Reader ko teen ka page milta hai, ya khaali page jiske peeche aur posts hain.

**Baaton ki ek hi copy rakho aur ek niyam ko tay karne do ki kaun kya dekhta hai.**
