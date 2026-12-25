Ek film set par actors line mein khade hain aur har ek ka ek score hai. Assistant usi line par `q` auditions chalata hai. Har audition pehle `k` aise scores chunta hai jo kam se kam `low` hain, aur apne kaam ka **log** likhta hai.

**Method `audition` likho.** `static List<Integer> audition(List<Integer> scores, int kind, int low, int k, List<String> log)` chune hue scores return karta hai.

- **Kind 1:** line ko aage se dekho. Jab score `s` dekha jaaye to `see s` add karo. Agar `s >= low` hai to `call s` add karo. `k` actors call hote hi ruk jao. Uske baad kisi ko nahi dekhna.
- **Kind 2:** assistant ko pehle poori line score ke badhte order mein chahiye. Isliye har score ka `see s`, line ke order mein, kisi bhi call se pehle aata hai. Phir sorted scores par chalo aur har `s >= low` ke liye `call s` add karo, jab tak `k` call na ho jaayein.

Agar `k` se kam scores qualify karte hain to sabko call karo. Program pehle log aur phir chune hue scores print karta hai.
