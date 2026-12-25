Hostel ke common shelf par snack packets rakhe hain. Warden har packet ka **aakhri sahi din** shelf ke order mein ek list mein likhta hai.

**`static int sweep(List<Integer> shelf, int today)` likho.** Ye `shelf` se har wo packet hatata hai jiska aakhri sahi din `today` se **chhota** hai, baaki ko unke order mein rakhta hai, aur batata hai ki kitne hataye.

Program usi list ko aage bhi use karta hai, isliye `shelf` ko hi badlo. Wo packets jodta hai aur `sweep` kai baar bulata hai.
