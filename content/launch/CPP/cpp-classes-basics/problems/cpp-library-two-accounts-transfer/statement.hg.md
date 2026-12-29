Page credits wala print card banao jo doosre card ko credits de sake, aur kisi card mein `500` se zyada na hon.

**Class `Card` likho**, jisme:

- `Card(int start)`: `start` credits wala card.
- `bool give(Card& other, int amount)`: `amount` credits is card se `other` mein bhejta hai aur `true` return karta hai.
- `int balance() const`: is card ke credits.

`give` **refuse** hota hai (`false` return, aur koi card nahi badalta) agar `amount` `0` ya usse kam ho, is card mein `amount` se kam ho, `other` `500` paar kar jaaye, ya `other` yahi card ho.

Class ke aas paas ka program likha hua hai. Wo cards banata hai, requests chalata hai aur print karta hai.
