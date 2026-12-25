Ek postal circle me `n` offices hain, number `1` se `n` tak. Office `1` head office hai. Baaki har office theek ek **parent** office ko report karta hai, aur parent se parent par chalte hue tum hamesha office `1` tak pahunchte ho. Office ke number random diye gaye the, isliye parent ka number apne neeche wale office se bada bhi ho sakta hai.

Office `u` ka **area** matlab `u` khud, har office jo `u` ko report karta hai, har office jo un offices ko report karta hai, aur aise hi aage.

Inspector `q` sawaal poochta hai. Har sawaal me do offices `u` aur `v` hain. **Har sawaal ke liye batao ki office `v`, office `u` ke area me hai ya nahi.**

Function `officeInside(n, parent, queries)` likho (Python aur C me: `office_inside`) jo har sawaal ka jawab, poochne ke kram me, lautaye.
