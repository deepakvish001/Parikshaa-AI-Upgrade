## Samasya

**1 bank transfer ko uske note ke bills mein baanto, sabse purana pehle, aur dikhao ki har bill par kitna baaki hai.**

## Samasya samjho

Software har bill ke liye 1 transfer dhoondhta hai. Asli customers aise pay nahi karte. Seedha join madad nahi karta: woh poore transfer ko uske har bill ke saath dohraata hai, to 910000 ki ginti 3 baar ho jaati.

> **Note:** Jab bhi ek payment row kai bills se match ho sakti hai, pehle poocho: kisko kitna milega? Customer ke paas iska rule hota hai, yahan "sabse purana pehle".

## Hal tak pahuncho

Note ke bills ko ek line mein khada karo. **Apni baari par bill ko transfer minus saare purane bills dikhta hai.** Woh utna leta hai jitna chahiye, ya jitna bacha hai.

Maano 200000 ka transfer hai aur 185000 ke 3 bills. **Kyun ye example?** Pehla 185000 leta hai, doosre ko aakhri 15000 milte hain. Teesre ke liye hisaab kehta hai 200000 - 370000 = -170000. Bill ko minus paisa nahi mil sakta, isliye bill ki upar wali limit ke saath 0 ki neeche wali limit bhi chahiye.

## Code likho

Note par running sum, minus bill khud, purane bills ka amount hai. SQLite mein 2 arguments wale `MIN` aur `MAX` seedhe functions hain, aggregate nahi. Same date ke bills ke liye window ke order mein `inv_no` chahiye: uske bina woh peers hain, aur har ek doosron ko apne se purana ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein H-335 ko 910000 - 555000 = 355000 milte hain aur 200000 baaki rehte hain.

**Time complexity:** notes ki `N` rows ke liye `O(N log N)`: window ko 1 sort chahiye.

**Aam galtiyan:** 0 ki limit nahi, window mein tie-break nahi, aur bank se inner join, jo un notes ko chhupa deta hai jinka paisa abhi raaste mein hai.
