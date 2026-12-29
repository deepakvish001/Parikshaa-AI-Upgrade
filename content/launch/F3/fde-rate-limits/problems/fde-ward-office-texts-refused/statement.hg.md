Ek ward office baadh ke notice ek text service se bhejta hai. Clerk likhti hai: "Kuch texts jaate hain, kuch refuse ho jaate hain, aur koi nahi batata kyun." Wo tumhe har text ke nikalne ka second bhejti hai. Mobile operator ki bhi shikayat hai: "Aapne `limit` texts per minute ka vaada kiya tha, humein to bahut zyada dikhte hain."

Service ka rule chhota hai. Wo **ghadi ke ek minute** mein zyada se zyada `limit` texts leti hai. Aisa minute second `0`, `60`, `120` waghairah par shuru hota hai, pehla text chahe jab aaye. Second `60` ka text naye minute ka hai.

**`explain(times, limit)` likho.** `times` mein seconds kram se hain; do texts ka second same ho sakta hai. Ek dict return karo:

- `"waits"`: har text ke liye ek number, accept hua to `0`. Refuse hua to uske apne second se agle minute ki shuruaat tak kitne second hain.
- `"rush"`: jo operator ko dikhta hai: lagataar kinhi 60 seconds mein **accept** hue texts ki sabse badi ginti. Ye 60 second kahin se bhi shuru ho sakte hain, jaise second `45` se `104`.
