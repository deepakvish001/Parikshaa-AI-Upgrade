A coaching centre has an app that guesses a student's grade from a practice sheet. The app was built from old sheets. To check it, the centre took new sheets, let the app guess, and wrote down the true grades. The app looks very good.

Then someone notices a problem. Some of the checked sheets belong to students whose old sheets were used to build the app. It may simply remember them. The centre wants to know how good the app is with students it has **never** met.

**Write `honest_check(built_ids, sheet_ids, truth, guess)`.** `built_ids` holds the student number of every old sheet; a student can be there many times. The other three are 1-D arrays of the same length `n`: for each checked sheet the student number, the true grade and the guessed grade (whole numbers). Return three numbers:

1. the share of checked **sheets** whose student is among `built_ids`;
2. the share of right guesses over all checked sheets;
3. the share of right guesses over only those checked sheets whose student is **not** among `built_ids`, or `-1` if there is no such sheet.

One student can have several checked sheets, and every sheet counts once. Do not change the inputs. The program around your function reads the cases and prints the results.
