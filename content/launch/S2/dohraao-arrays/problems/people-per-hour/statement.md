The railway museum in Mysuru is open all day and all night during a heritage week. The day has **24 hours**, numbered 0 to 23. Hour 0 is from midnight to 1 a.m., and hour 23 is the last hour before midnight.

The entry system keeps one record per **visitor**: the hour `s` in which the visitor came in, and the hour `e` in which the visitor left. A visitor is **inside in every hour from `s` to `e`, both included**. So a visitor with `s = 9` and `e = 11` is counted in hours 9, 10 and 11, and a visitor with `s = e = 14` is counted in hour 14.

The manager wants three things. **Print:**

1. **the number of visitors inside in each of the 24 hours,**
2. **the busiest hour,**
3. **how many of the 24 hours had nobody inside.**

If several hours share the biggest count, the busiest hour is the **smallest** of them. All 24 hours count for the third answer, also the early morning and late night ones.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
