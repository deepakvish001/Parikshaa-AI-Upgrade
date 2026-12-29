## Samasya

**Seats quota se becho, wait karne walon ko aage badhao, aur chart ke saath quota khatam karo.**

```text
Input                    Output
10                       yes
quota general 2 2 all    yes
quota ladies 1 1 women   1
book general 30 m        0
book ladies 25 m         2
book general 41 w        3
book general 19 m        waiting 1
status 3                 up 3 1
cancel 1                 yes
status 3                 seat 1
seats                    3 2 0
```

Ticket 3 apne quota mein sabse pehle wait kar raha hai, isliye ticket 1 cancel hote hi use seat 1 milti hai. Khaali seat 3 abhi uske kaam ki nahi, kyunki wo doosre quota ki hai.

## Samasya samjho

- Quota mein seat khaali ho to koi wait nahi karta, isliye ek cancel zyada se zyada ek insaan ko ek seat deta hai.
- Waiting ki jagah list mein ek position hai. Ticket kuch na kare tab bhi badalti hai.
- Notice aage badhne ka hai, booking ka nahi.

> **Note:** Chart cancel ke naye niyam nahi laata. Wo sirf ye badalta hai ki kaun ek line mein hai.

## Hal tak pahuncho

### Example 1: do quota aur shaam ka chart

General ke paas seat 1 hai, ladies ke paas seat 2. Ticket 1 aur 2 general aur ladies mein baithe hain, ticket 3 ladies mein wait karta hai, ticket 4 general mein. Chart line ko 3, 4 bana deta hai. Ab general ka ticket 1 cancel hota hai, aur seat 1 ticket 3 ko milti hai.

**Kyun ye example?** Chart se pehle wahi seat ticket 4 ko milti.

### Brute force

Tickets ki ek list rakho aur har command ke baad use khojo. Phir har method poochta hai ki chart bana ya nahi, aur dono hisse jaldi alag ho jaate hain.

### Optimal

`Pool` mein khaali seats aur waiting tickets hain aur ek method, `fill`, jo dono ke rehte seats deta hai. `Quota` wo jodta hai jo sirf booking ke liye hai: rule aur sabse lambi line. `Ticket` apna pool jaanta hai, isliye cancel matlab remove aur fill, chart se pehle bhi aur baad mein bhi. Chart pools ko jodta hai, tickets ko jude hue pool ki taraf modta hai aur use bharta hai. Kaun sunega, ye notice ka kaam hai.

```text
 «interface» Notice <------- Train
   movedUp(ticket, seat)     addQuota, book, cancel
                             makeChart, status, seats
                               |              |
                               | 0..*         | 0..*
                               v              v
 «interface» QuotaRule <---- Quota ------>  Pool <----- Ticket
   allows(age, woman)        longest        free seats  number, seat
     ^      ^      ^                        waiting     cancelled
     |      |      |                        fill(notice)
   All   Women   FromAge (the program's)
```

## Code likho

Ek `Train` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w + s) for a command, O(t log t) once for the chart, with w waiting tickets, s seats and t tickets hai aur extra space O(t + s) hai.

Aam galti: Waiting lists jodna par seat wale tickets ko purane quota mein chhod dena. Unme se koi cancel ho to seat us pool mein jaati hai jahan ab koi wait nahi karta.

**Niyam jab ye badle ki kaun baant raha hai, to saanjha object badlo, methods nahi.**
