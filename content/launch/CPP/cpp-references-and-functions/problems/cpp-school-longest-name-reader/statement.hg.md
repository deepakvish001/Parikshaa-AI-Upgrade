School ke register mein `n` students ke naam hain. Use koi badal nahi sakta. Name board ke liye peon baar baar poochta hai: in do naamon mein se **lamba** kaunsa hai?

**Function likho** `const string& longerName(const string& a, const string& b)`. Ye dono strings mein se lambi wali return kare. Dono ki length barabar ho to `a` return kare.

Isse **wahi string wapas deni hai jo pass hui thi**, uski copy nahi. Iske aas paas ka program dekhta hai ki wapas aayi string register mein kahan rehti hai aur wo position print karta hai. Agar string register ki un do entries mein se nahi hai to wo `0` print karta hai. Register `const` hai, isliye function use badal nahi sakta.
