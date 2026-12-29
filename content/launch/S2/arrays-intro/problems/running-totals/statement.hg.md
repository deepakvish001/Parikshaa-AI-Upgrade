**Har din ke liye din 1 se us din tak (use milakar) ke munafe ka sum print karo.**

`n` dinon ke munafe rupees me hain, positive, **zero ya negative** ho sakte hain.

Unhe array me rakho aur `runningTotals(a)` likho, jo size `n` ka naya array `r` return kare jahan `r[i] = a[0] + a[1] + ... + a[i]`.

Din `d` index `d - 1` par hai. Total 2^31 - 1 paar kar sakta hai (10^9 rupees wale kai din), to 64-bit numbers lo (C++ me `long long`, Java me `long`). Program 10^5 dino ke liye bhi tez hona chahiye.
