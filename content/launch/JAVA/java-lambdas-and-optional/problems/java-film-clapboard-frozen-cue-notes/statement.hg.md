`static void addCues(List<Supplier<String>> cues, int from, int to, int[] takes)` likho, jo baad mein padhe jaane wale notes banaye. `takes[s]` scene `s` ka abhi ka take number hai (`n` scenes hain), retake use `1` badhata hai.

`from` se `to` tak har scene `s` ke liye, isi order mein, `cues` ke ant mein ek `Supplier<String>` jodo. Uske `get()` ki har call chaar numbers single spaces se deti hai:
1. uska scene `s`,
2. cue **add hote waqt** `s` ka take number,
3. **abhi**, is call par, `s` ka take number,
4. **yeh cue** kitni baar padha gaya, is call samet.

Program cues banata hai, retakes karta hai aur cues padhta hai. Cue apna kaam sirf padhe jaane par karta hai.
