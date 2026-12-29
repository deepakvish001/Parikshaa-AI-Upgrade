Ek security agency har raat apne saare guards ki ek poori list bhejti hai. Jo guard usmein nahi hai, uska gate pass turant band ho jaata hai. Ek Tuesday ko unka export pehle kuch pages ke baad ruk gaya. Humne 340 guards hata diye, aur subah wo sab ek airport ke bahar khade the jiske gates par koi nahi tha.

Ab se, ek site par bahut zyada naam gayab hon to wo **held** rahenge, jab tak agency mein koi unhe dekh na le. **`run_night(book, night, few, percent)` likho.** `book` ko tum badal sakte ho:

- `book["workers"]`: guard ke code se uski site tak ka dict;
- `book["held"]`: site se un codes ki list tak ka dict jo wahan kal raat held the, sirf un sites ke liye jahan koi hai.

`night` mein `list` hai, aaj raat ki list, code se site tak ka dict, aur `approved`, wo sites jinke liye agency ne aaj **kal raat ke held naam** padhkar haan kaha.

Guard **missing** hai jab wo book mein ho aur aaj ki list mein kahin na ho. Wo us site par gina jaata hai jahan book use dikhati hai. Jo guard list mein doosri site ke saath hai, wo sirf doosri jagah gaya hai. Ab har site ke liye:

1. Site approved hai to jo missing guards wahan kal raat held the, wo hataye jaate hain. Haan sirf in naamon ke liye thi: jo held guard list mein wapas aa gaya, wo rehta hai.
2. Site ke baaki missing guards lo. Agar wo zyada se zyada `few` hain, ya aaj raat se pehle book mein is site par jitne guards the unke zyada se zyada `percent` per cent hain, to wo hataye jaate hain. Warna wo sab held hote hain, aur koi nahi hataya jaata.

Aaj ki list ke naye guards aur badli hui sites hamesha book mein likhi jaati hain, us site par bhi jahan naam held hain. Held guards `book["workers"]` mein rehte hain. Baad mein `book["held"]` mein sirf aaj raat ke held naam hon. Hataye gaye codes ki list return karo, kram koi bhi.
