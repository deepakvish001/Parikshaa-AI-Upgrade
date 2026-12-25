Hostel laundry har liye gaye kapde aur har wapas kiye gaye kapde ko likhti hai, ek ek line mein: `G room item` matlab laundry ko diya, `R room item` matlab wapas aaya. Lines kisi bhi order mein aa sakti hain.

Kisi room ka item **gayab** hai agar usne uske jitne pieces diye, utne wapas nahi aaye. Zyada wapas aaye pieces ignore hote hain.

**Function `missing_clothes(events)` likho**, jahan `events` `(kind, room, item)` ki list hai. Room se `(item, count)` pairs ki list tak ki mapping return karo, jisme `count` gayab pieces hain. Bada count pehle; barabar count wale items us order mein jisme us room ne unhe **pehli baar diya**. Jis room ka kuch gayab nahi wo mapping mein nahi hona chahiye.

Function ke aas paas ka program rooms ko chhote number se bade tak print karta hai.
