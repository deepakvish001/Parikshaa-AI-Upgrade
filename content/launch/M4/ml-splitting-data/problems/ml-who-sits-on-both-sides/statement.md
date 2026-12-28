A hostel in Varanasi trained a program that guesses a student's **mess plan** (a number from 0 to 9) from one monthly record. A student has many monthly records. The records were dealt into a train pile and a test pile one by one, so some students may sit in both. For such a student the program can simply remember the plan.

You get the numbers of one finished run. Find out how good the program is on students it has **never seen**.

- A test record is **familiar** if its student has at least one record in the train pile. All other test records are **new**.
- The accuracy of a group of records is the part where the guess equals the true plan:

$$\text{accuracy} = \frac{\text{records guessed right}}{\text{records in the group}}$$

**Write `read_run(train_ids, test_ids, truth, guess)`.** The first two are 1-D arrays with the student number of every record; `truth` and `guess` belong to the test records, in the same order as `test_ids`. Return four things:

1. the number of familiar test **records**;
2. the accuracy on all test records;
3. the accuracy on the new test records, or `-1.0` if there are none;
4. a 1-D array of the students who are in both piles, each once, in rising order.

Do not change the inputs. The program around your function reads the runs and prints the results.
