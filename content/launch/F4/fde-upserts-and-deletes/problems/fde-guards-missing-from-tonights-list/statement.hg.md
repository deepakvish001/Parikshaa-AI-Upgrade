**`run_night(book, night, few, percent)` likho**: aaj raat ki poori list se guards ki book update karo, par jis site par bahut zyada naam gayab hon wahan ke naam hataane ke bajaay **held** rakho.

Ek security agency list bhejti hai, aur jo guard usmein nahi uska gate pass band ho jaata hai. Ek baar export beech mein ruk gaya, aur saikdon guards bahar khade the.

- `book["workers"]`: guard ke code se uski site tak ka dict.
- `book["held"]`: site se wahan kal raat held codes tak ka dict, sirf un sites ke liye jahan koi hai.
- `night`: `list`, code se site tak ka dict, aur `approved`, wo sites jinke **kal raat ke held naamon** par agency ne haan kaha.

Guard **missing** hai jab wo book mein ho aur aaj ki list mein kahin na ho. Wo book wali apni site par gina jaata hai. Jo list mein doosri site par hai, wo sirf jagah badla hai.

Har site ke liye:

1. Approved hai to un missing guards ko hatao jo wahan kal raat held the. Jo held guard list mein wapas aa gaya, wo rehta hai.
2. Baaki saare missing guards lo; jo site approved nahi hai, wahan kal raat ke held bhi inhi mein hain. Wo zyada se zyada `few` hon, ya aaj raat se pehle book mein is site ke saare guards ke zyada se zyada `percent` per cent hon, to unhe hatao. Warna sab ko held rakho.

`book` ko hi badlo:

- Naye guards aur badli hui sites hamesha likho, held naamon wali site par bhi.
- Held guards `book["workers"]` mein rehte hain.
- `book["held"]` mein ant mein sirf aaj raat ke held naam hon.

**Hataye gaye codes ki list return karo**, kram koi bhi.
