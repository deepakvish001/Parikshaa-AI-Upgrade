Bahut saare problems tumse array me koi value dhoondhne ko nahi kehte. Wo ek rule ke andar **sabse accha number** maangte hain:

- wo **sabse chhoti** battery range jo scooter ko zyada se zyada 2 charging stops me town tak le jaaye;
- wo **sabse chhoti** walk jisse gali ka har ghar kisi water tank ke paas ho;
- wo **sabse bada** gap jo tum highway par kuch tea stalls band karke stalls ke beech rakh sako.

Har plan try karna bekaar hai. Stops, tanks ya stalls chunne ke bahut zyada tareeke hain. Har jawab, 1, 2, 3, ..., try karna bhi aksar bahut dheema hai: range 10^9 km ki ho sakti hai, aur jawab 10^18 ho sakta hai.

Ye chapter aise problem ko ulta kar deta hai. "**sabse accha x kya hai?**" ki jagah hum poochte hain "**kya x se ho sakta hai?**". Ye doosra sawaal aksar aasaan hota hai. Ek range R di ho, to ek simple greedy drive 1 pass me bata deti hai ki 2 stops kaafi hain ya nahi. Aur haan/nahi ke jawab line me aate hain: nahi, nahi, ..., nahi, haan, haan, ..., haan. Aisi row kahan palat-ti hai, ye tum pehle se jaante ho: ye pichhle chapter ka "first true" hai, bas array indexes ki jagah possible jawabon par chalaya hua.

To poora method 2 tukde hain jo tum dekh chuke ho:

- binary-search-boundaries ka **binary-search template**, closed `lo..hi`, `while (lo <= hi)` aur ek `ans` variable ke saath;
- greedy-basics ke style me ek **greedy check**: 1 pass, 1 simple rule, aur ek chhota proof ki rule kabhi kisi doosre plan se bura nahi karta.

Ye kahan aata hai:

- **Interviews** me ye bahut pasand hai, kyunki code chhota hai aur sochna nahi. "Ye monotonic kyun hai?" aur "Tumhara check sahi kyun hai?" aam follow-ups hain.
- Lagbhag 1300 se 1800 rating ke **contests** me ye "minimise the maximum", "maximise the minimum", "sabse chhoti speed", "sabse badi length" jaise shabdon ke peeche chhupa hota hai.
- Yahi idea aage phir aata hai: real numbers par, graphs par (path par sabse bada weight jo tum abhi bhi allow kar sako) aur mushkil searches ke andar.

Is lesson ke baad ke 23 practice problems sab ise use karte hain. Unhe shuru karne se pehle monotonic checks aur range wale sections padho.
