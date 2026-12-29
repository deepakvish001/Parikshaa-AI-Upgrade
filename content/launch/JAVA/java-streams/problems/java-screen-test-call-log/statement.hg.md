`static List<Integer> audition(List<Integer> scores, int kind, int low, int k, List<String> log)` likho: kam se kam `low` wale pehle `k` scores chuno, kaam ka **log** likhte hue, aur chune scores lautaao. Usi queue par `q` aise auditions chalte hain.

- **Kind 1:** front se chalo. Score `s` dekhne par `see s`; `s >= low` ho to `call s`. `k` call hote hi ruko; uske baad kisi ko nahi dekha jaata.
- **Kind 2:** pehle poori queue badhte order mein chahiye, to har score ka `see s`, queue order mein, kisi call se pehle. Phir sorted scores par chalo aur har `s >= low` ka `call s`, `k` call hone tak.

`k` se kam qualify karein to sabko bulao. Program log, phir chune scores print karta hai.
