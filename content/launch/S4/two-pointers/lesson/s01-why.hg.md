Kabir Kolkata me ek book fair par hai. Uske paas 515 rupees ka gift voucher hai. Wo tabhi chalta hai jab wo theek 2 books khareede aur poora voucher use kare. Stall par 10 books hain, aur price list kam se zyada ki taraf sorted hai. Wo kaunsi 2 books chune?

Wo har pair aazma sakta hai. 10 books ke liye ye 45 pairs hain, par 10^5 books ke liye lagbhag 5 · 10^9.

Ek smart tareeka hai. Ek ungli sabse sasti book par rakho aur ek sabse mehngi par. 2 prices jodo. Agar jod chhota hai, to left ungli ko right le jaao. Agar bada hai, to right ungli ko left le jaao. Har kadam 1 book ko hamesha ke liye bahar kar deta hai, to zyada se zyada n - 1 kadam lagte hain.

Yahi **two pointers** ka idea hai. 2 indexes data par chalte hain, aur har kadam unme se ek ko ek tay disha me badhata hai. Koi pointer peechhe nahi jaata, to kul kaam O(n) hai.

Is idea ke kai roop hain: diye gaye jod wala pair, in place duplicates hatana, 2 sorted lists ko merge karna, aur 3 numbers jinka jod target ho. Ye chapter sab cover karta hai. Ye proof bhi deta hai ki koi pair kyun nahi chhootta.
