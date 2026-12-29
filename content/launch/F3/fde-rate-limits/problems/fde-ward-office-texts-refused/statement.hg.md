Pata karo ki service ne kaunse texts refuse kiye, har ek ko kitna rukna tha, aur mobile operator ko ek saath kitne dikhte hain.

Ek ward office baadh ke notice bhejta hai. Clerk poochti hai ki kuch texts refuse kyun hote hain. Mobile operator ki shikayat hai ki use minute mein `limit` se bahut zyada texts dikhte hain.

Service **ghadi ke ek minute** mein zyada se zyada `limit` texts leti hai. Aisa minute second `0`, `60`, `120` waghairah par shuru hota hai, pehla text chahe jab aaye. Second `60` ka text naye minute ka hai.

**`explain(times, limit)` likho.** `times` mein har text ka second hai, kram se; do texts ka second same ho sakta hai.

**Ek dict return karo:**

- `"waits"`: har text ke liye ek number, accept hua to `0`. Refuse hua to uske apne second se agle minute ki shuruaat tak kitne second hain.
- `"rush"`: lagataar kinhi 60 seconds mein **accept** hue texts ki sabse badi ginti. Ye 60 second kahin se bhi shuru ho sakte hain, jaise second `45` se `104`.
