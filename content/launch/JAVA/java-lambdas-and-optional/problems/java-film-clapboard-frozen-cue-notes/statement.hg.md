Film set par `n` scenes hain. `takes[s]` scene `s` ka abhi ka take number hai, aur retake use `1` se badhata hai. Director ka assistant **cues** banata hai: aise notes jo baad mein padhe jaate hain, shayad kai baar.

**Method `static void addCues(List<Supplier<String>> cues, int from, int to, int[] takes)` likho.** `from` se `to` tak har scene `s` ke liye, isi order mein, ye `cues` ke end mein ek `Supplier<String>` jodta hai. Us cue par har `get()` call chaar numbers ek-ek space se alag karke deti hai:

1. uska scene `s`,
2. scene `s` ka take number **jis waqt cue joda gaya tha**,
3. scene `s` ka take number **abhi**, is call ke waqt,
4. **is cue** ko kitni baar padha gaya hai, ye call mila kar.

Method ke aas paas ka program likha hua hai. Wo cues banata hai, retake karta hai, cues padhta hai aur har read ka jawab print karta hai. Cue apna kaam tabhi karta hai jab use padha jaata hai.
