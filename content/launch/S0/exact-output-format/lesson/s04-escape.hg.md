Kuch characters quotes ke andar seedhe type nahi ho sakte. `"` text ko khatam kar dega, aur newline code ki line tod dega. Isliye inhe aage **backslash** `\` laga kar likhte hain. Is jode ko **escape sequence** kehte hain.

Abhi chahiye wale chaar upar ki table me hain: `\n` (newline), `\t` (tab), `\"` (double quote) aur `\\` (ek backslash). Ye C++ aur Java me ek jaise kaam karte hain.

Do jaal:

- Normal letter se pehle akela backslash backslash nahi chhaapta. `C:\data` chhapne ke liye `"C:\\data"` likho.
- **Tab** ek character hai, spaces ka group nahi. Expected output me tab ho to `\t` chhapo; spaces hon to spaces. Screen par ek jaise dikhte hain aur judge ke liye alag hain.
