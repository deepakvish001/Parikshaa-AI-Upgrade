Library har member ko ek print card deti hai jisme page credits hote hain. Ek card doosre ko credits de sakta hai, par kisi card mein `500` se zyada kabhi nahi hote.

**Class `Card` likho**, jisme:

- `Card(int start)`: `start` credits wala card.
- `bool give(Card& other, int amount)`: `amount` credits is card se `other` mein bhejta hai aur `true` return karta hai.
- `int balance() const`: is card ke credits.

`give` **refuse** hota hai (`false` return, aur koi card nahi badalta) agar `amount` `0` ya usse kam ho, is card mein `amount` se kam ho, `other` `500` paar kar jaaye, ya `other` yahi card ho.

Class ke aas paas ka program likha hua hai. Wo cards banata hai, requests chalata hai aur print karta hai.
