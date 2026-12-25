Ek railway crossing par ek train ke liye `k` gates khulte hain aur uske baad band hote hain, sabse aakhir mein khula sabse pehle. Band hote waqt gate atak sakta hai, aur train mein bhi dikkat ho sakti hai. Station master ko **har** error chahiye, sirf ek nahi.

**Class `Gate` aur method `run` likho.**

- `Gate` try-with-resources mein use ho sake. `new Gate(number, jams, closed)` gate `number` banata hai (1 se gino). Use close karne par `closed[0]` mein 1 judta hai, aur `jams` true ho to uske baad `Exception` throw hoti hai, message `gate number`, jaise `gate 2`.
- `static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception` gates 1 se `k` kholta hai. Sab khulne par, `trainFails` true ho to `Exception("train")` throw karta hai. Phir saare gates band hote hain.

Main error wo hai jo sabse pehle hui. Baad ki har error usse **suppressed** ke roop mein, hone ke order mein, judni chahiye. Aas paas ka program main error aur phir suppressed wali print karta hai.
