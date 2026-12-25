Hospital ki desk har baar patient shift hone par register mein nayi row jodti hai. Row mein patient number `pid` aur `ward` hota hai. Ek hi patient kai baar aa sakta hai, aur har patient ki sirf **latest row** sahi hai. Neeche wali rows baad ki hain.

**Function `latest_entries(df)` likho.** `df` mein columns `pid` (whole numbers) aur `ward` (text) hain. Aisa frame return karo jismein yahi do columns hon aur har patient ki sirf latest row ho. Jo rows bachti hain unka order wahi rahe jo register mein hai.

Patient wapas usi ward mein bhi ja sakta hai jahan pehle tha. Program tumhari rows ko `pid:ward` likh kar print karta hai.
