Hostel ka warden har repair request register mein likhta hai. Request mein ek `id` (1, 2, 3, … likhne ke order mein), urgency `level` aur `floor` hota hai. Electrician free hone par in rules se ek waiting request leta hai:
1. **bada** `level` pehle;
2. level same ho to **neeche wala** `floor` pehle;
3. level aur floor dono same hon to **chhota** `id` pehle.

**Comparator `ServeLater` likho**, `priority_queue<Request, vector<Request>, ServeLater>` ke liye. Ye ek struct hai jiska `operator()(const Request& a, const Request& b) const` tab `true` return karta hai jab `a` ko `b` ke **baad** serve karna ho.

Struct `Request` aur queue use karne wala program likha hua hai.
