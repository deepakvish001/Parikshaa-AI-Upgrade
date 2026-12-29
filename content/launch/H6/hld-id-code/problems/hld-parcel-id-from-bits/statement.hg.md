**Ek class `ParcelIds` likho jisse courier ki har scanning machine parcels par apni id khud lagaye, kisi se pooche bina.**

Program har machine ke liye ek `ParcelIds(epoch, machine_bits, seq_bits, machine)` banata hai. Saare samay poore milliseconds me hain. Id ek poora number hai jo teen hisson se banta hai, sabse upar ke bits se sabse neeche ke bits tak:

1. **samay ka hissa**: samay minus `epoch`;
2. **machine number**, `machine_bits` bits me;
3. **sequence number**, `seq_bits` bits me.

Teen methods likho:

- `make(now)` naye parcel ki id lautata hai. Ek millisecond me is machine ke pehle parcel ka sequence number 0 hai, usi millisecond ke doosre ka 1, aur aise hi aage. Naye millisecond me wo phir 0 se shuru hota hai.
- `read(id)` kisi bhi id ka tuple `(time, machine, seq)` lautata hai, doosri machine ki banayi id ka bhi. `time` poora samay hai, `epoch` wapas jodkar.
- `first(time)` wo sabse chhoti id lautata hai jo **koi bhi** machine `time` par bana sakti hai. Office isse us samay ke aur uske baad ke saare parcels dhoondhta hai.

`now` kabhi peeche nahi jaata, aur koi machine ek millisecond me utni se zyada ids nahi banati jitni uske sequence bits gin sakte hain.
