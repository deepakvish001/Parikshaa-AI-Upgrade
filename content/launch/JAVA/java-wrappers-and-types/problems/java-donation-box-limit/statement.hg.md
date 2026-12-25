Festival committee apna balance ek Java `int` mein rakhti hai. Har entry `v` value ke `c` coupons hai: box `c * v` se badalta hai. Negative value matlab paisa diya gaya, isliye balance zero se neeche ja sakta hai.

**Method `static boolean add(int[] box, int c, int v)` likho.** `box[0]` balance hai. Agar `c * v` aur naya balance dono `int` mein aate hain, to naya balance rakho aur `true` return karo. Nahi to `box[0]` ko waisa hi chhodo aur `false` return karo. Ye rule `c * v` par akele bhi lagta hai, chahe naya balance fit ho jaata.

Program har entry ke baad `OK` ya `NO` aur balance print karta hai.
