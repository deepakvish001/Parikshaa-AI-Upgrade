**"Sorting ke liye `<=` theek hai, ye sirf barabar items ka kram badalta hai."** C++ me ye strict weak ordering todta hai. Ye undefined behaviour hai: crash ya atak sakta hai, sirf barabari ko upar-neeche nahi karta. `<` lo.

**"`(a, b) -> a - b` ints tulne ka chhota tareeka hai."** Jab values door hon tab ye overflow karta hai, jaise 2 · 10^9 aur −2 · 10^9, aur phir kram galat hota hai. `Integer.compare(a, b)` utna hi chhota hai aur hamesha sahi.

**"`sort` barabar items ko input ke kram me rakhta hai."** C++ `sort` aisa koi vaada nahi karta. 10 items par stable dikh sakta hai aur 10^5 par toot sakta hai. `stable_sort` lo, ya aakhri key ki tarah index jodo.

**"`.reversed()` sirf aakhri key ulti karta hai."** Java me ye ab tak bani poori chain ulti karta hai. `comparingInt(P::score).thenComparing(P::name).reversed()` score se neeche **aur** naam se neeche sort karta hai. `.reversed()` theek us key ke baad lagao jiske liye hai.

**"Comparator batata hai ki a, b se bada hai ya nahi."** Ye batata hai ki a, b se **pehle** jaata hai ya nahi. Descending kram me iska matlab "bada" hai.
