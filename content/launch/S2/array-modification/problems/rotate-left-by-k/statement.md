In a hostel mess in Pune, one student does the lunch duty each day. Warden Joseph keeps a duty list of roll numbers. Every day the student at the top of the list does the duty, and then that roll number moves to the bottom of the list. Everybody else moves up by one place.

The list has `n` roll numbers. **Print the list as it will look after `k` days.**

`k` can be very big, much bigger than `n`, so playing the days one by one is too slow. Notice that after `n` days every student has done one duty and the list is back to where it started.

Write the function `rotateLeft(a, k)`. It gets the array `a` of roll numbers and the number of days `k`, and returns a **new array** with the list after `k` days. Do not change `a`. The program around it reads the input and prints the array your function returns, on one line with single spaces.

If `k` is 0, the list does not change. Two students never share a roll number.
