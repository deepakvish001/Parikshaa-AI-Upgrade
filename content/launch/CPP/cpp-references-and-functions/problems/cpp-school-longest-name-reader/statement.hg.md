`const string& longerName(const string& a, const string& b)` likho: do names mein se lamba wala lautaao. Length barabar ho to `a`.

Tumhe **wahi string lautani hai jo pass hui thi**, uski copy nahi. Names `n` student names ke register se aate hain jo `const` hai, to use badal nahi sakte. Program check karta hai ki lautayi string register mein kahan hai aur wo position print karta hai. String dono register entries mein se na ho to `0` print karta hai.
