Katni ke telegraph office ki lobby me ek display board hai. Clerk message ko ek-ek key karke type karta hai, aur board par message waisa dikhta hai jaisa wo abhi hai. Key ya to ek lowercase letter hai, jo aakhir me jud jaata hai, ya `<`, jo aakhri letter mita deta hai. Khaali board par `<` kuch nahi karta.

Inspector ke paas words ki ek list hai. **Har key ke baad** wo ginta hai ki board par har word kitni baar dikh raha hai (occurrences overlap ho sakte hain), aur use us word ke total me jod deta hai. Yaani jo word das keys tak board par rahe, wo das baar gina jaata hai.

**Har word ka total print karo, list ke kram me.** List me ek hi word do baar ho sakta hai.

Function `screenTime(keys, words)` likho (Python aur C me: `screen_time`) jo totals lautaye.
