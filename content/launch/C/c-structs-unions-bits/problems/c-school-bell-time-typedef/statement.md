A school rings a bell when each activity ends. The first activity starts at a given time on a 24-hour clock, and the activities follow one another without a gap. A long camp may run past midnight, even for many days.

The starter makes a type named `Time` with `typedef`: a struct with the members `hour` and `minute`. **Write `Time add_minutes(Time t, int m)`** which returns the clock time `m` minutes after `t`. The hour of the result is from 0 to 23 and the minute from 0 to 59.

The program around it is written for you. It writes `Time` without the word `struct`. It prints the time of every bell, and at the end the starting time and the last bell.
