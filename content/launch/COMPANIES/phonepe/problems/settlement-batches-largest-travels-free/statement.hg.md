Ek payment system ko `n` payment records bank ko bhejne hain. Ye pehle se time ke kram me hain, aur record `i` ka size `a[i]` hai.

Records ko zyada se zyada `k` **batches** me kaata jaata hai. Batch paas-paas ke records ka ek group hai, aur har record theek ek batch me hota hai. Har batch me **sabse bada ek record free priority lane se jaata hai**. Batch ka **load** uske baaki saare records ke size ka total hai. Agar batch me sabse bada size ek se zyada baar aaye, to un records me se sirf ek free hota hai.

**Records ko aise kaato ki saare batches me sabse bhaari load jitna ho sake utna chhota ho, aur wo load lautao.**

Function `smallestHeaviest(a, k)` likho (Python aur C me: `smallest_heaviest`).
