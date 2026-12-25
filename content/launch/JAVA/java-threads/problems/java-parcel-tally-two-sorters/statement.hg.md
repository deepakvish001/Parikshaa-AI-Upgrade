Ek post office mein ek hi shared hisaab hai: har city ke liye us city ko book hue parcels ka total weight. Parcels jodi mein aate hain, aur **do sorter threads jodi ke dono parcels ek hi pal mein jodte hain**.

**`static void addParcel(ConcurrentHashMap<String, Integer> counts, String city, int weight)` likho.** Ye `city` ke total mein `weight` jodta hai. Jo city abhi map mein nahi hai wo `weight` se shuru hoti hai. Koi parcel khona nahi chahiye, tab bhi jab dono sorters ek saath wahi city book karein.

Iske aas paas ka program likha hua hai. Wo aapko aisa map de sakta hai jo padhne mein dheema hai, taaki dono sorters aapke method ke andar ek saath hon.
